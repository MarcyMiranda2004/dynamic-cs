import {Trash2Icon} from 'lucide-react'

// Delete button for modal footers
const DeleteButton = ({label, onClick}: {label: string; onClick: () => void}) => (
    <button type="button" onClick={onClick} className="buttonClass dangerButtonClass">
        <Trash2Icon size={16} aria-hidden="true" className="inline-block align-text-bottom"/> {label}
    </button>
);
export default DeleteButton;
