import { createClient } from "@/lib/supabase/server";
import { withAdminAuth } from "../../../lib/auth/server";

export const GET = withAdminAuth(async (req: Request) => {
  const supabase = await createClient();

  // --- Calculate today's date in the business timezone ---
  // Read timezone from business_settings
  let businessTimezone = "Africa/Nairobi"; // fallback
  try {
    const { data: settings, error } = await supabase
      .from("business_settings")
      .select("timezone")
      .limit(1)
      .maybeSingle();
    if (error && error.code !== "PGRST116") {
      // Log error but continue with fallback
      console.error("Error fetching business_settings timezone:", error);
    } else if (settings?.timezone) {
      businessTimezone = settings.timezone;
    }
  } catch (err) {
    console.error("Exception fetching business_settings timezone:", err);
  }

  // Calculate current date using Intl.DateTimeFormat (timezone-aware)
  const now = new Date();
  const isoDate = now.toISOString().split("T")[0]; // UTC date for reference only

  // Use Intl.DateTimeFormat to get the calendar date in the business timezone
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: businessTimezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const [year, month, day] = formatter.format(now).split("/");
  const businessDate = `${year}-${month}-${day}`;

  // Ensure proper formatting (Intl.DateTimeFormat en-CA gives YYYY-MM-DD)
  const businessDateISO = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;

  // --- Query 1: Today's Bookings ---
  let todayBookings = [];
  try {
    const { data: bookings, error } = await supabase
      .from("bookings")
      .select(`*`)
      .eq("booking_date", businessDateISO)
      .order("created_at", { ascending: false });

    if (error) throw error;
    todayBookings = bookings || [];
  } catch (err) {
    console.error("Error fetching today's bookings:", err);
  }

  // --- Query 2: Total Customers ---
  // Count from customers table (not from bookings)
  let totalCustomers = 0;
  try {
    const { count, error } = await supabase
      .from("customers")
      .select("*", { count: "exact", head: true });

    if (error) throw error;
    totalCustomers = count || 0;
  } catch (err) {
    console.error("Error fetching total customers:", err);
  }

  // --- Query 3: Active Services ---
  // WI-8: Query from split service card tables instead of legacy 'services' table
  let activeServices = 0;
  try {
    const [
      { count: navCount },
      { count: infoCount },
      { count: packageCount },
    ] = await Promise.all([
      supabase
        .from("service_nav_cards")
        .select("*", { count: "exact", head: true })
        .eq("is_active", true),
      supabase
        .from("service_info_cards")
        .select("*", { count: "exact", head: true })
        .eq("is_active", true),
      supabase
        .from("service_package_cards")
        .select("*", { count: "exact", head: true })
        .eq("is_active", true),
    ]);
    activeServices = (navCount || 0) + (infoCount || 0) + (packageCount || 0);
  } catch (err) {
    console.error("Error fetching active services:", err);
  }

  // --- Query 4: Pending Messages ---
  let pendingMessages = 0;
  try {
    const { count, error } = await supabase
      .from("contact_messages")
      .select("*", { count: "exact", head: true })
      .eq("status", "new");

    if (error) throw error;
    pendingMessages = count || 0;
  } catch (err) {
    console.error("Error fetching pending messages:", err);
  }

  // --- Query 5: Recent Bookings (latest 5) ---
  let recentBookings: Array<{ id: string; booking_date: string; status: string; total_amount: number; created_at: string }> = [];
  try {
    const { data: bookings, error } = await supabase
      .from("bookings")
      .select(`id, booking_date, status, total_amount, created_at, customer_id`)
      .order("created_at", { ascending: false })
      .limit(5);

    if (error) throw error;
    recentBookings = bookings || [];
  } catch (err) {
    console.error("Error fetching recent bookings:", err);
  }

  // --- Query 6: Activity (latest 4 records) ---
  // Determine if activity is user-specific or global
  // If user-specific, scope by the authenticated profile ID
  let activityLogs = [];
  try {
    const { data: logs, error } = await supabase
      .from("activity_logs")
      .select(`*`)
      .order("created_at", { ascending: false })
      .limit(4);

    if (error) throw error;
    activityLogs = logs || [];
  } catch (err) {
    console.error("Error fetching activity logs:", err);
  }

  // --- Query 7: Notifications (latest 5 records) ---
  let notifications = [];
  try {
    const { data: notifs, error } = await supabase
      .from("notifications")
      .select(`*`)
      .order("created_at", { ascending: false })
      .limit(5);

    if (error) throw error;
    notifications = notifs || [];
  } catch (err) {
    console.error("Error fetching notifications:", err);
  }

  // --- API Response ---
  const response = {
    todayBookings,
    totalCustomers,
    activeServices,
    pendingMessages,
    recentBookings,
    activity: activityLogs,
    notifications,
    businessDate: businessDateISO,
    timezone: businessTimezone,
  };

  return new Response(JSON.stringify(response), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
});