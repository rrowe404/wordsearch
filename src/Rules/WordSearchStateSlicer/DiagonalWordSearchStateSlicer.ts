import { WordSearchState } from '../WordSearchState/WordSearchState';
import { LetterWithPosition } from '../LetterWithPosition/LetterWithPosition';

/**
 * This class doesn't implement the WordSearchStateSlicer interface nor should it be injectable
 * It's only used to share the main loop between the two injectable services
 */
export class DiagonalWordSearchStateSlicer {
  private bottomsUp = false;

  /**
   * totally stolen from https://stackoverflow.com/questions/35917734/how-do-i-traverse-an-array-diagonally-in-javascript
   * what, you thought I wanted to think about this?? :D :D :D
   */
  public createSlice(
    currentState: WordSearchState
  ): LetterWithPosition[][] {
    const diagonalCount = currentState.rows + currentState.columns - 1;
    const diagonals: LetterWithPosition[][] = [];

    for (let i = 0; i < diagonalCount; i++) {
      diagonals.push([]);
    }

    for (let row = currentState.rows - 1; row >= 0; row--) {
      for (let column = 0; column < currentState.columns; column++) {
        const diagonalIndex = this.bottomsUp
          ? column + currentState.rows - row - 1
          : row + column;

        diagonals[diagonalIndex].push({
          letter: currentState.getValueAt(row, column),
          row,
          column,
        });
      }
    }

    return diagonals.filter((diagonal) => diagonal.length > 0);
  }

  public setBottomsUp() {
    this.bottomsUp = true;
    return this;
  }

  public setTopDown() {
    this.bottomsUp = false;
    return this;
  }
}
