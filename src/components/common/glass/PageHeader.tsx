import type {ReactNode} from "react";

interface PageHeaderProps {
    eyebrow?: string;
    title: ReactNode;
    description?: ReactNode;
    actions?: ReactNode;
}

const PageHeader = ({eyebrow, title, description, actions}: PageHeaderProps) => (
    <header className="dcs-page-header flex shrink-0 flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
            {eyebrow && <p className="dcs-eyebrow">{eyebrow}</p>}
            <h1 className="dcs-display mt-1.5 text-4xl sm:text-5xl">{title}</h1>
            {description && <p className="mt-2 text-sm text-(--text)/60">{description}</p>}
        </div>

        {actions && <div className="flex flex-wrap items-center gap-3 max-sm:w-full">{actions}</div>}
    </header>
);
export default PageHeader;
