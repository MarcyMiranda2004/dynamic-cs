import type {CSSProperties, ElementType, HTMLAttributes, ReactNode} from "react";

// Base glass panel; accent sets the glow color
type GlassTag = "div" | "section" | "article" | "aside" | "li" | "button";

interface GlassTileProps extends HTMLAttributes<HTMLElement> {
    as?: GlassTag;
    accent?: string;
    interactive?: boolean;
    children?: ReactNode;
}

const GlassTile = ({as = "div", accent, interactive = false, className = "", style, children, ...rest}: GlassTileProps) => {
    const Tag = as as ElementType;
    const tileStyle = accent ? ({"--tile-accent": accent, ...style} as CSSProperties) : style;
    const buttonProps = as === "button" ? {type: "button"} : {};

    return (
        <Tag
            {...buttonProps}
            {...rest}
            style={tileStyle}
            className={`dcs-tile ${interactive ? "dcs-tile-interactive" : ""} ${as === "button" ? "w-full" : ""} ${className}`}
        >
            {children}
        </Tag>
    );
};
export default GlassTile;
