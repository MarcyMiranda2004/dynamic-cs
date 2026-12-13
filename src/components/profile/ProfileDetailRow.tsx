import type {ReactNode} from "react";

interface ProfileDetailRowProps {
    label: string;
    value: ReactNode;
    action?: ReactNode;
}

const ProfileDetailRow = ({label, value, action}: ProfileDetailRowProps) => (
    <div className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <dt className="dcs-eyebrow sm:w-40 sm:shrink-0">{label}</dt>

        <dd className="flex min-w-0 items-center justify-between gap-3 sm:flex-1 sm:justify-end">
            <span className="min-w-0 font-semibold wrap-break-word sm:text-right">{value}</span>
            {action}
        </dd>
    </div>
);
export default ProfileDetailRow;
