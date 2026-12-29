import type {CharacterSummary} from "@/types/characters";
import type {BaseSheet, CreationProgress, CreationStep} from "@/types/sheet";

// Counts completed steps; the first missing one is the next step
export const getCreationProgress = <TSheet extends BaseSheet>(sheet: TSheet, steps: CreationStep<TSheet>[]): CreationProgress => {
    const missing = steps.filter((step) => !step.isComplete(sheet));

    return {
        done: steps.length - missing.length,
        total: steps.length,
        nextStep: missing[0]?.label ?? null,
    };
};

export const isDraft = (character: CharacterSummary): boolean =>
    character.progress.done < character.progress.total;

export const progressRatio = (progress: CreationProgress): number =>
    progress.total === 0 ? 1 : progress.done / progress.total;
