import type {ReactNode} from 'react'

interface PanelHeadingProps {
    title: string;
    action?: ReactNode;
    level?: 'h2' | 'h3';
};

// Section title with an action on the right
const PanelHeading = ({title, action, level: Level = 'h3'}: PanelHeadingProps) => (
    <div className="flex items-center justify-between gap-2 border-b border-ui-accent/35 pb-1">
        <Level className="m-0 text-sm font-extrabold tracking-widest text-ui-accent uppercase">{title}</Level>
        {action}
    </div>
);
export default PanelHeading;
