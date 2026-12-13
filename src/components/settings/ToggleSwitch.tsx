interface ToggleSwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
}

const ToggleSwitch = ({checked, onChange, label}: ToggleSwitchProps) => (
    <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dcs-neon) ${
            checked ? "bg-(--dcs-neon)" : "bg-(--text)/15"
        }`}
    >
        <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-sm transition-transform duration-200 motion-reduce:transition-none ${
                checked ? "translate-x-5" : "translate-x-0"
            }`}
        />
    </button>
);
export default ToggleSwitch;
