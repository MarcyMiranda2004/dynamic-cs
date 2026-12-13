import type {ReactNode} from "react";

interface SectionTitleProps {
    title: string;
    action?: ReactNode;
    className?: string;
}

const SectionTitle = ({title, action, className = ""}: SectionTitleProps) => (
    <div className={`flex flex-wrap items-center justify-between gap-3 ${className}`}>
        <h2 className="dcs-display text-xl sm:text-2xl">{title}</h2>
        {action}
    </div>
);
export default SectionTitle;
