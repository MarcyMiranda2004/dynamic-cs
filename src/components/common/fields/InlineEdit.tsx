import {useState} from 'react'

// Inline editing: click a value to edit it; Enter, Esc or focus loss close it

// Hides number spinners so the value stays centered
const NO_SPINNER =
    '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none'

interface ClickValueProps {
    value: string | number
    inputType: 'text' | 'number'
    onCommit: (raw: string) => void
    ariaLabel: string
    placeholder?: string
    centered?: boolean
    // Applied in both read and edit mode
    className?: string
}

const ClickValue = ({value, inputType, onCommit, ariaLabel, placeholder, centered = false, className = ''}: ClickValueProps) => {
    // null = not editing
    const [draft, setDraft] = useState<string | null>(null)
    const editing = draft !== null
    const align = centered ? 'text-center' : 'text-left'

    // The button stays in the layout under the input, so nothing shifts
    return (
        <div className="relative w-full min-w-0">
            <button
                type="button"
                onClick={() => setDraft(String(value))}
                aria-label={`${ariaLabel}: modifica`}
                aria-hidden={editing}
                tabIndex={editing ? -1 : 0}
                title={String(value)}
                className={`block min-h-9 max-sm:min-h-[44px] w-full min-w-0 cursor-text overflow-hidden border-0 border-b border-transparent bg-transparent px-1 py-1.5 text-ellipsis whitespace-nowrap text-inherit hover:bg-ui-accent/10 focus-visible:bg-ui-accent/10 focus-visible:outline-none ${align} ${className} ${editing ? 'invisible' : ''}`}
            >
                {value === '' ? '—' : value}
            </button>

            {editing && (
                <input
                    autoFocus
                    className={`inputClass ${align} ${inputType === 'number' ? NO_SPINNER : ''} absolute inset-0 h-full ${className}`}
                    type={inputType}
                    inputMode={inputType === 'number' ? 'numeric' : undefined}
                    aria-label={ariaLabel}
                    placeholder={placeholder}
                    value={draft}
                    onFocus={(event) => event.target.select()}
                    onChange={(event) => {
                        setDraft(event.target.value)
                        onCommit(event.target.value)
                    }}
                    onBlur={() => setDraft(null)}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === 'Escape') event.currentTarget.blur()
                    }}
                />
            )}
        </div>
    )
}

interface ClickTextProps {
    value: string
    onChange: (value: string) => void
    ariaLabel: string
    placeholder?: string
    centered?: boolean
    className?: string
}

export const ClickText = ({value, onChange, ...props}: ClickTextProps) => (
    <ClickValue value={value} inputType="text" onCommit={onChange} {...props}/>
)

interface ClickNumberProps {
    value: number
    onChange: (value: number) => void
    ariaLabel: string
    centered?: boolean
    className?: string
}

export const ClickNumber = ({value, onChange, ...props}: ClickNumberProps) => (
    <ClickValue value={value} inputType="number" onCommit={(raw) => onChange(Number(raw) || 0)} {...props}/>
)

// Labeled versions for field grids
export const InlineTextField = ({label, ...props}: Omit<ClickTextProps, 'ariaLabel'> & {label: string}) => (
    <div className="grid min-w-0 content-start gap-1">
        <span className="fieldLabelClass">{label}</span>
        <ClickText ariaLabel={label} {...props}/>
    </div>
)

export const InlineNumberField = ({label, ...props}: Omit<ClickNumberProps, 'ariaLabel'> & {label: string}) => (
    <div className="grid min-w-0 content-start gap-1">
        <span className="fieldLabelClass">{label}</span>
        <ClickNumber ariaLabel={label} {...props}/>
    </div>
)
