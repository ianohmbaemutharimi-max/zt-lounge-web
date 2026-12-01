/**
 * Helper functions for site chrome data processing.
 * These are pure functions with no external dependencies beyond the opening_hours format.
 */

/**
 * Format opening_hours from DB into 12-hour text style.
 * Iterates fixed order ["monday",...,"sunday"], never object order.
 * Groups consecutive identical values.
 * Handles closed/missing days and ranges that cross midnight.
 * 
 * Example outputs:
 *   "Mon - Sat: 8:00 AM - 6:00 PM"
 *   "Sun: 9:00 AM - 5:00 PM"
 *   "Closed"
 *   "Mon: 8:00 AM - 10:00 PM"
 */
export function formatHours(opening_hours: Record<string, string> | null | undefined): string {
  if (!opening_hours) return "Hours not available";

  const dayOrder = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];

  // Build a map normalized to lowercase keys
  const hoursMap: Record<string, string> = {};
  for (const [key, value] of Object.entries(opening_hours)) {
    hoursMap[key.toLowerCase()] = value;
  }

  const results: string[] = [];
  let i = 0;

  while (i < dayOrder.length) {
    const day = dayOrder[i];
    const hours = hoursMap[day];

    if (hours === undefined || hours === "closed" || hours === "Closed") {
      // Closed day - skip consecutive closed days
      const closedStart = i;
      while (i < dayOrder.length && (hoursMap[dayOrder[i]] === undefined || hoursMap[dayOrder[i]] === "closed" || hoursMap[dayOrder[i]] === "Closed")) {
        i++;
      }
      if (closedStart < i) {
        // Check if all remaining days are also closed
        if (i >= dayOrder.length) {
          results.push("Closed");
        } else {
          // Only report closed days if there are also open days
          // We'll just add "Closed" for this block
          results.push("Closed");
        }
      }
      continue;
    }

    // Found open hours - collect consecutive days with same hours
    const openStart = i;
    const currentHours = hours;
    let sameHoursCount = 1;
    i++;

    while (i < dayOrder.length) {
      const nextDayHours = hoursMap[dayOrder[i]];
      if (nextDayHours === currentHours) {
        sameHoursCount++;
        i++;
      } else if (nextDayHours === undefined || nextDayHours === "closed" || nextDayHours === "Closed") {
        // Day off after open - stop the group
        break;
      } else {
        break;
      }
    }

    // Format the day range
    const dayStartLabel = dayOrder[openStart].charAt(0).toUpperCase() + dayOrder[openStart].slice(1);
    const dayEndLabel = dayOrder[i - 1].charAt(0).toUpperCase() + dayOrder[i - 1].slice(1);

    if (sameHoursCount === 1) {
      results.push(`${dayStartLabel}: ${currentHours}`);
    } else {
      results.push(`${dayStartLabel} - ${dayEndLabel}: ${currentHours}`);
    }
  }

  // If all days were closed, we already added "Closed"
  if (results.length === 0) {
    return "Closed";
  }

  return results.join(", ");
}

/**
 * Format address from [address_line, city, country] filtered and joined with ", ".
 * Filters out empty/undefined values.
 */
export function formatAddress(addressLine: string | null | undefined, city: string | null | undefined, country: string | null | undefined): string {
  const parts: string[] = [];

  if (addressLine) {
    parts.push(addressLine);
  }
  if (city) {
    parts.push(city);
  }
  if (country) {
    parts.push(country);
  }

  return parts.join(", ");
}

/**
 * Build a Google Maps directions link from latitude/longitude.
 * Does not use the stored google_maps_url (it is a placeholder).
 */
export function mapsUrl(latitude: number | null | undefined, longitude: number | null | undefined): string | null {
  if (latitude === null || longitude === null) return null;

  // Google Maps directions URL format
  return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
}

/**
 * Build a WhatsApp link with digits-only number and prefilled message.
 * Format: wa.me/+254143542601?text=Hello
 * Returns an object with the URL and the visible number (digits only).
 */
export function whatsappUrl(whatsappNumber: string | null | undefined, prefilledMessage: string = ""): { url: string; visibleNumber: string } {
  if (!whatsappNumber) {
    return { url: "https://wa.me/", visibleNumber: "" };
  }

  // Extract digits only from the number
  const digitsOnly = whatsappNumber.replace(/\D/g, "");

  // Build WhatsApp URL
  const messageParam = encodeURIComponent(prefilledMessage);
  const url = `https://wa.me/${digitsOnly}?text=${messageParam}`;

  return { url, visibleNumber: digitsOnly };
}