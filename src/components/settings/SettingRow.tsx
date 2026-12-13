import type {ReactNode} from "react";

interface SettingRowProps {
    title: string;
    description?: string;
    inline?: boolean;
    children: ReactNode;
}

const SettingRow = ({title, description, inline = false, children}: SettingRowProps) => (
    <div
        className={`flex py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
            inline ? "flex-row items-center justify-between gap-4" : "flex-col gap-3"
        }`}
    >
        <div className="min-w-0">
            <p className="font-semibold">{title}</p>
            {description && <p className="mt-0.5 text-sm text-(--text)/60">{description}</p>}
        </div>

        <div className={`flex flex-wrap items-center gap-3 sm:w-auto sm:shrink-0 ${inline ? "shrink-0" : "w-full"}`}>{children}</div>
    </div>
);
export default SettingRow;
