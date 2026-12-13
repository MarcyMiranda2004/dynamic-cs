import {getInitials} from "@/utils/user";

const SIZES = {
    sm: "size-9 rounded-xl text-xs",
    md: "size-11 rounded-xl text-sm",
    lg: "size-14 rounded-2xl text-lg",
};

interface CharacterAvatarProps {
    name: string;
    accent: string;
    size?: keyof typeof SIZES;
    className?: string;
}

const CharacterAvatar = ({name, accent, size = "md", className = ""}: CharacterAvatarProps) => (
    <span
        aria-hidden="true"
        className={`grid shrink-0 place-items-center font-extrabold text-[#14161a] ${SIZES[size]} ${className}`}
        style={{background: accent}}
    >
        {getInitials(name)}
    </span>
);
export default CharacterAvatar;
