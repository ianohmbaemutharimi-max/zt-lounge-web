import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/server";

export default function DashboardOverview() {
  // TODO: These state variables are populated but not yet rendered in the UI
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [kpis, setKPIs] = useState({ todayBookings: 0, totalCustomers: 0, activeServices: 0, pendingMessages: 0 });
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [recentBookings, setRecentBookings] = useState<{ id: string; booking_date: string; status: string; total_amount: number; created_at: string }[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [activity, setActivity] = useState<{ id: string; message: string; created_at: string }[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [notifications, setNotifications] = useState<{ id: string; message: string; }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDashboardData() {
      setLoading(true);
      try {
        const supabase = await createClient();
        // WI-8: Query from split service card tables instead of legacy 'services' table
        const [
          { count: todayBookings },
          { count: totalCustomers },
          { count: navCount },
          { count: infoCount },
          { count: packageCount },
          { count: pendingMessages },
        ] = await Promise.all([
          supabase.from("bookings").select("*", { count: "exact", head: true }).eq("booking_date", new Date().toISOString().split("T")[0]),
          supabase.from("customers").select("*", { count: "exact", head: true }),
          supabase.from("service_nav_cards").select("*", { count: "exact", head: true }).eq("is_active", true),
          supabase.from("service_info_cards").select("*", { count: "exact", head: true }).eq("is_active", true),
          supabase.from("service_package_cards").select("*", { count: "exact", head: true }).eq("is_active", true),
          supabase.from("contact_messages").select("*", { count: "exact", head: true }).eq("status", "new"),
        ]);
        const activeServices = (navCount || 0) + (infoCount || 0) + (packageCount || 0);

        setKPIs({ todayBookings: todayBookings || 0, totalCustomers: totalCustomers || 0, activeServices: activeServices || 0, pendingMessages: pendingMessages || 0 });

        const { data: bookings, error: bookingsError } = await supabase.from("bookings").select("id, booking_date, status, total_amount, created_at").order("created_at", { ascending: false }).limit(5);
        if (bookingsError) throw bookingsError;
        setRecentBookings(bookings || []);

        const { data: logs, error: logsError } = await supabase.from("activity_logs").select("*").order("created_at", { ascending: false }).limit(4);
        if (logsError) throw logsError;
        setActivity(logs || []);

        const { data: notifs, error: notifsError } = await supabase.from("notifications").select("*").order("created_at", { ascending: false }).limit(5);
        if (notifsError) throw notifsError;
        setNotifications(notifs || []);

        setLoading(false);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data");
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="p-8">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-600"><p>{error}</p></div>;
  }

  return null;
}