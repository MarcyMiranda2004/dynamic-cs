
interface PreviewFieldProps {
    label: string;
    value: string | number;
    clampClassName?: string;
};

// Read-only field preview, used inside clickable blocks
const PreviewField = ({label, value, clampClassName = 'line-clamp-3'}: PreviewFieldProps) => (
    <div className="grid min-w-0 content-start gap-1">
        <span className="fieldLabelClass">{label}</span>
        <span className={`valueClass ${clampClassName}`}>{value === '' ? '—' : value}</span>
    </div>
);
export default PreviewField;
