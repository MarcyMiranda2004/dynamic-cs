import type {User} from "firebase/auth";

// Falls back to the email prefix
export const getDisplayName = (user: User | null | undefined): string =>
    user?.displayName ?? user?.email?.split("@")[0] ?? "Username";

export const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
};
