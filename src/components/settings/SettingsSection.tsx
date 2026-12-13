import {useId, type ReactNode} from "react";
import GlassTile from "@/components/common/glass/GlassTile";

interface SettingsSectionProps {
    title: string;
    accent?: string;
    children: ReactNode;
}

const SettingsSection = ({title, accent, children}: SettingsSectionProps) => {
    const headingId = useId();

    return (
        <section aria-labelledby={headingId} className="grid gap-3">
            <h2 id={headingId} className="dcs-eyebrow px-1">
                {title}
            </h2>

            <GlassTile accent={accent} className="divide-y divide-(--text)/8 px-4 sm:px-5">
                {children}
            </GlassTile>
        </section>
    );
};
export default SettingsSection;
