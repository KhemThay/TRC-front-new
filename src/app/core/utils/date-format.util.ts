import { format, toZonedTime } from 'date-fns-tz';

const TIMEZONE = 'Asia/Phnom_Penh';

export function formatDate(date: string | Date): string {
    const zonedDate = toZonedTime(new Date(date), TIMEZONE);
    return format(zonedDate, 'dd MMM yyyy', { timeZone: TIMEZONE });
}

export function formatDateTime(date: string | Date): string {
    const zonedDate = toZonedTime(new Date(date), TIMEZONE);
    return format(zonedDate, 'MMM dd, yyyy, h:mm a', { timeZone: TIMEZONE });
}
