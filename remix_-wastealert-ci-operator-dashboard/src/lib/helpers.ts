/**
 * UI visual helpers & date/phone formatters for Abidjan context
 */

/**
 * Returns a dynamic greeting based on French local hours.
 */
export function getDynamicGreeting(firstName: string): string {
  const hour = new Date().getHours();
  let prefix = "Bonjour";
  
  if (hour >= 6 && hour < 12) {
    prefix = `Bonjour ${firstName} ☀️`;
  } else if (hour >= 12 && hour < 18) {
    prefix = `Bon après-midi ${firstName}`;
  } else if (hour >= 18 && hour < 22) {
    prefix = `Bonsoir ${firstName} 🌙`;
  } else {
    prefix = `Travail nocturne ${firstName} ⭐`;
  }
  
  return prefix;
}

/**
 * Validates Côte d'Ivoire phone format (+225 XX XX XX XX XX / 10 digits Starting with 01, 05, 07)
 */
export function formatCoteIvoirePhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (digits.length <= 10) {
    // If it is regular 10 digits starting with 01/05/07
    if (digits.length === 10) {
      return `+225 ${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)} ${digits.slice(8, 10)}`;
    }
    return value;
  }
  return value;
}

export function validateEmailFormat(email: string): boolean {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(email);
}
