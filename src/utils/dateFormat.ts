// Date formatting in Italian
const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

const relativeFormat = new Intl.RelativeTimeFormat("it", {numeric: "auto"});

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

export const formatRelativeTime = (iso: string, now: Date = new Date()): string => {
    const date = new Date(iso);
    const diff = now.getTime() - date.getTime();

    if (diff < MINUTE_MS) return "adesso";
    if (diff < HOUR_MS) return relativeFormat.format(-Math.floor(diff / MINUTE_MS), "minute");
    if (diff < DAY_MS && startOfDay(date) === startOfDay(now)) return relativeFormat.format(-Math.floor(diff / HOUR_MS), "hour");

    const days = Math.round((startOfDay(now) - startOfDay(date)) / DAY_MS);
    if (days < 31) return relativeFormat.format(-days, "day");
    if (days < 365) return relativeFormat.format(-Math.floor(days / 30), "month");
    return relativeFormat.format(-Math.floor(days / 365), "year");
};

export const formatLongDate = (date: Date = new Date()): string =>
    date.toLocaleDateString("it-IT", {weekday: "long", day: "numeric", month: "long"});

export const formatShortDate = (value: string | Date | null | undefined): string => {
    if (!value) return "—";
    const date = typeof value === "string" ? new Date(value) : value;
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("it-IT", {day: "numeric", month: "long", year: "numeric"});
};

export const getGreeting = (date: Date = new Date()): string => {
    const hour = date.getHours();
    if (hour >= 5 && hour < 12) return "Buongiorno";
    if (hour >= 12 && hour < 18) return "Buon pomeriggio";
    if (hour >= 18 && hour < 22) return "Buonasera";
    return "Buonanotte";
};
