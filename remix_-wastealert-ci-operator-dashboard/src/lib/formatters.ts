/**
 * Formatter utilities for dates, phone numbers, and files.
 */

// Formats phone numbers dynamically towards +225 XX XX XX XX XX or similar CI pattern
export function formatCIPhone(value: string): string {
  // Clear any non-digits
  const digits = value.replace(/\D/g, '');
  if (digits.startsWith('225')) {
    const main = digits.slice(3);
    return `+225 ${groupDigits(main)}`;
  }
  return value; // fallback
}

function groupDigits(digits: string): string {
  const parts: string[] = [];
  for (let i = 0; i < digits.length; i += 2) {
    if (parts.length >= 5) {
      parts[parts.length - 1] += digits.slice(i);
      break;
    }
    parts.push(digits.slice(i, i + 2));
  }
  return parts.join(' ');
}

// Converts standard byte counts to human-readable string formats (< 5MB)
export function formatBytes(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

// Formats calendar dates to localized string formats
export function formatCalendarDate(dateStr?: string | null, formatType: string = "DD/MM/YYYY"): string {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;

  const pad = (n: number) => String(n).padStart(2, '0');
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();

  if (formatType === "MM/DD/YYYY") {
    return `${month}/${day}/${year}`;
  }
  if (formatType === "YYYY-MM-DD") {
    return `${year}-${month}-${day}`;
  }
  return `${day}/${month}/${year}`;
}
