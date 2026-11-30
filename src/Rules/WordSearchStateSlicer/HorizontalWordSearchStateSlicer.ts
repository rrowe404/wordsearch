import { WordSearchStateSlicer } from './WordSearchStateSlicer';
import { WordSearchState } from '../WordSearchState/WordSearchState';
import { LetterWithPosition } from '../LetterWithPosition/LetterWithPosition';

export class HorizontalWordSearchStateSlicer implements WordSearchStateSlicer {
  createSlice(currentState: WordSearchState): LetterWithPosition[][] {
    const slice: LetterWithPosition[][] = [];

    for (let i = 0; i < currentState.rows; i++) {
      const row: LetterWithPosition[] = [];

      for (let j = 0; j < currentState.columns; j++) {
        row.push({
          letter: currentState.getValueAt(i, j),
          row: i,
          column: j,
        });
      }

      slice.push(row);
    }

    return slice;
  }
}
