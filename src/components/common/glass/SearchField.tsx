import {SearchIcon} from "lucide-react";

interface SearchFieldProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    shortcut?: string;
    label?: string;
    className?: string;
}

const SearchField = ({value, onChange, placeholder = "Cerca...", shortcut, label = "Cerca", className = ""}: SearchFieldProps) => (
    <label className={`dcs-field ${className}`}>
        <SearchIcon size={15} aria-hidden="true" className="shrink-0 text-(--text)/55" />

        <input
            type="text"
            inputMode="search"
            aria-label={label}
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-(--text)/45"
        />

        {shortcut && <kbd className="dcs-kbd max-sm:hidden">{shortcut}</kbd>}
    </label>
);
export default SearchField;
