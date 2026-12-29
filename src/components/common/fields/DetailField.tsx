import {useState} from 'react'
import Modal from '@/components/common/elements/Modal'
import PreviewField from '@/components/common/fields/PreviewField'
import {TextField} from '@/components/common/fields/EditableField'

interface DetailFieldProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    clampClassName?: string;
};

// Long text: preview on the sheet, full editing in a modal
const DetailField = ({label, value, onChange, clampClassName}: DetailFieldProps) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="grid min-w-0 content-start gap-1">
            <button type="button" onClick={() => setOpen(true)} aria-label={`${label}: apri e modifica`}
                    className="rowButtonClass grid min-w-0 content-start py-0.5 text-inherit">
                <PreviewField label={label} value={value} clampClassName={clampClassName}/>
            </button>

            {open && (
                <Modal title={label} onClose={() => setOpen(false)}>
                    <TextField label={label} value={value} multiline onChange={onChange}/>
                </Modal>
            )}
        </div>
    );
};
export default DetailField;
