export interface ChipOption<T extends string> {
    value: T;
    label: string;
    count?: number;
}

interface FilterChipsProps<T extends string> {
    label: string;
    options: ChipOption<T>[];
    value: T;
    onChange: (value: T) => void;
    className?: string;
}

const FilterChips = <T extends string>({label, options, value, onChange, className = ""}: FilterChipsProps<T>) => (
    <div role="group" aria-label={label} className={`flex flex-wrap items-center gap-2 ${className}`}>
        {options.map((option) => (
            <button
                key={option.value}
                type="button"
                aria-pressed={option.value === value}
                onClick={() => onChange(option.value)}
                className="dcs-chip"
            >
                {option.label}
                {option.count !== undefined && <span className="tabular-nums opacity-60">{option.count}</span>}
            </button>
        ))}
    </div>
);
export default FilterChips;
