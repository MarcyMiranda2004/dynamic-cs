import type {CSSProperties, ReactNode} from "react";

interface BadgeProps {
    color?: string;
    dot?: boolean;
    className?: string;
    children: ReactNode;
}

const Badge = ({color, dot = false, className = "", children}: BadgeProps) => (
    <span className={`dcs-badge ${className}`} style={color ? ({"--badge-tone": color} as CSSProperties) : undefined}>
        {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
        {children}
    </span>
);
export default Badge;
