import type {ReactNode} from 'react'
import PanelHeading from '@/components/common/elements/PanelHeading'

interface TileProps {
    title?: string;
    children: ReactNode;
    action?: ReactNode;
    className?: string;
}

// Basic sheet panel with optional title and action
const Tile = ({title, children, action, className = ''}: TileProps) => (
    <section className={`sectionClass min-w-0 ${className}`}>
        {title && <PanelHeading title={title} action={action}/>}
        {children}
    </section>
);
export default Tile;
