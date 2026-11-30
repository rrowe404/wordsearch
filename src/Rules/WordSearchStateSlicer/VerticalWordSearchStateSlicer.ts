import { WordSearchStateSlicer } from './WordSearchStateSlicer';
import { WordSearchState } from '../WordSearchState/WordSearchState';
import { LetterWithPosition } from '../LetterWithPosition/LetterWithPosition';

/**
 * also pretty simple, get an array for each column as-is
 */
export class VerticalWordSearchStateSlicer implements WordSearchStateSlicer {
  createSlice(currentState: WordSearchState): LetterWithPosition[][] {
    const slice: LetterWithPosition[][] = [];

    for (let i = 0; i < currentState.columns; i++) {
      const column: LetterWithPosition[] = [];

      for (let j = 0; j < currentState.rows; j++) {
        column.push({
          letter: currentState.getValueAt(j, i),
          row: j,
          column: i,
        });
      }

      slice.push(column);
    }

    return slice;
  }
}
