import type {ReactNode} from "react";

interface EmptyStateProps {
    icon?: ReactNode;
    title: string;
    description?: string;
    action?: ReactNode;
    className?: string;
}

const EmptyState = ({icon, title, description, action, className = ""}: EmptyStateProps) => (
    <div className={`grid place-items-center gap-2 rounded-2xl border border-dashed border-(--fake-glass-border) px-6 py-10 text-center ${className}`}>
        {icon && <span className="grid size-11 place-items-center rounded-full bg-(--text)/8 text-(--text)/70">{icon}</span>}
        <p className="font-semibold">{title}</p>
        {description && <p className="max-w-sm text-sm text-(--text)/60">{description}</p>}
        {action && <div className="mt-2">{action}</div>}
    </div>
);
export default EmptyState;
