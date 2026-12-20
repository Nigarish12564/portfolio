import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getCurrentSemester(): string {
  // 1st semester began in Fall 2025 (August).
  const startYear = 2025;
  const startMonth = 7; // August, 0-indexed

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

  const monthsPassed = (currentYear - startYear) * 12 + (currentMonth - startMonth);
  const semesterNumber = Math.max(1, Math.floor(monthsPassed / 6) + 1);

  const suffix = (n: number) => {
    if (n % 100 >= 11 && n % 100 <= 13) return "th";
    switch (n % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  return `${semesterNumber}${suffix(semesterNumber)}`;
}

