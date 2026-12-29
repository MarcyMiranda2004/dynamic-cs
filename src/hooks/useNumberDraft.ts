import {useState, type ChangeEvent} from 'react'

export const useNumberDraft = (value: number, onChange: (value: number) => void) => {
    // Raw text while focused, so the field can be empty; null shows the saved value
    const [draft, setDraft] = useState<string | null>(null);

    return {
        value: draft ?? String(value),
        onFocus: () => setDraft(String(value)),
        onBlur: () => setDraft(null),
        onChange: (event: ChangeEvent<HTMLInputElement>) => {
            setDraft(event.target.value)
            onChange(Number(event.target.value) || 0)
        },
    };
};
