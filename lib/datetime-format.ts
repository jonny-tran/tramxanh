import { format, formatDistanceToNow, parseISO } from "date-fns";
import { vi } from "date-fns/locale/vi";

/**
 * Format datetime ISO string (2025-11-24T18:16:53.604Z) thành các định dạng khác nhau
 */

/**
 * Format ngày tháng đầy đủ: "24 tháng 11, 2025"
 */
export function formatDate(date: string | Date): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "d 'tháng' M, yyyy", { locale: vi });
}

/**
 * Format ngày giờ đầy đủ: "24 tháng 11, 2025 lúc 18:16"
 */
export function formatDateTime(date: string | Date): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "d 'tháng' M, yyyy 'lúc' HH:mm", { locale: vi });
}

/**
 * Format ngày giờ đầy đủ với giây: "24 tháng 11, 2025 lúc 18:16:53"
 */
export function formatDateTimeWithSeconds(date: string | Date): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "d 'tháng' M, yyyy 'lúc' HH:mm:ss", { locale: vi });
}

/**
 * Format ngày ngắn gọn: "24/11/2025"
 */
export function formatShortDate(date: string | Date): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "dd/MM/yyyy", { locale: vi });
}

/**
 * Format ngày giờ ngắn gọn: "24/11/2025 18:16"
 */
export function formatShortDateTime(date: string | Date): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "dd/MM/yyyy HH:mm", { locale: vi });
}

/**
 * Format thời gian tương đối: "2 giờ trước", "3 ngày trước"
 */
export function formatRelativeTime(date: string | Date): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return formatDistanceToNow(dateObj, {
    addSuffix: true,
    locale: vi,
  });
}

/**
 * Format ngày tháng dài: "Thứ Hai, 24 tháng 11, 2025"
 */
export function formatLongDate(date: string | Date): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "EEEE, d 'tháng' M, yyyy", { locale: vi });
}

/**
 * Format chỉ giờ: "18:16"
 */
export function formatTime(date: string | Date): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "HH:mm", { locale: vi });
}

/**
 * Format chỉ giờ với giây: "18:16:53"
 */
export function formatTimeWithSeconds(date: string | Date): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "HH:mm:ss", { locale: vi });
}

/**
 * Format tháng năm: "Tháng 11, 2025"
 */
export function formatMonthYear(date: string | Date): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "'Tháng' M, yyyy", { locale: vi });
}
