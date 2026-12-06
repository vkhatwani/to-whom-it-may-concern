import { AccountA, AccountBWithReflection } from '../components/narrative/NarrativeComparison';
import { ArtifactSelection, LeftBehind } from '../components/narrative/ArtifactSelection';
import { ClosingTitle, ReturningDrawing } from '../components/narrative/FinalReflection';
import { PersonalScrapbookPage } from '../components/narrative/PersonalScrapbookPage';
import { useEpilogue } from '../components/narrative/epilogueContext';

/** Epilogue: The Story You Tell. Four stages share state across the two pages. */
export function EpilogueLeft() {
  const { stage } = useEpilogue();
  return (
    <div style={{ inset: 0 }}>
      {stage <= 1 && <PersonalScrapbookPage />}
      {stage === 2 && <AccountA />}
      {stage === 3 && <ReturningDrawing />}
    </div>
  );
}

export function EpilogueRight() {
  const { stage } = useEpilogue();
  return (
    <div style={{ inset: 0 }}>
      {stage === 0 && <ArtifactSelection />}
      {stage === 1 && <LeftBehind />}
      {stage === 2 && <AccountBWithReflection />}
      {stage === 3 && <ClosingTitle />}
    </div>
  );
}
