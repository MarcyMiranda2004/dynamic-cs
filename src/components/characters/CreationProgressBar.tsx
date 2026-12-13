import {CheckIcon} from "lucide-react";
import type {CreationProgress} from "@/types/sheet";

interface CreationProgressBarProps {
    progress: CreationProgress;
    accent?: string;
    showLabel?: boolean;
    className?: string;
}

const CreationProgressBar = ({progress, accent = "var(--text)", showLabel = true, className = ""}: CreationProgressBarProps) => {
    const complete = progress.done >= progress.total;
    const segments = Array.from({length: progress.total}, (_, index) => index < progress.done);

    return (
        <div className={`grid gap-1.5 ${className}`}>
            {showLabel && (
                <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="truncate text-(--text)/70">
                        {complete ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-(--text)/85">
                                <CheckIcon size={13} aria-hidden="true" />
                                Scheda completa
                            </span>
                        ) : (
                            <>Manca: <span className="font-semibold text-(--text)/90">{progress.nextStep}</span></>
                        )}
                    </span>
                    <span className="shrink-0 tabular-nums text-(--text)/55">{progress.done} di {progress.total}</span>
                </div>
            )}

            <div
                role="progressbar"
                aria-label="Sezioni completate"
                aria-valuemin={0}
                aria-valuemax={progress.total}
                aria-valuenow={progress.done}
                aria-valuetext={`${progress.done} sezioni su ${progress.total}`}
                className="flex gap-1"
            >
                {segments.map((filled, index) => (
                    <span
                        key={index}
                        className="h-1.5 flex-1 rounded-full bg-(--text)/12"
                        style={filled ? {background: accent} : undefined}
                    />
                ))}
            </div>
        </div>
    );
};
export default CreationProgressBar;
