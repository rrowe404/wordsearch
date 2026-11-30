import { WordSearchStateSlicer } from './WordSearchStateSlicer';
import { WordSearchState } from '../WordSearchState/WordSearchState';
import { DiagonalWordSearchStateSlicer } from './DiagonalWordSearchStateSlicer';

/**
 * the most complex.
 * [q, m, c]
 * [j, n, b]
 * [p, i, g]
 * should become
 * [p] *
 * [i, j], *
 * [g, n, q],
 * [b, m],
 * [c]
 */
export class BottomLeftToTopRightDiagonalWordSearchStateSlicer implements WordSearchStateSlicer {
    createSlice(currentState: WordSearchState) {
        return new DiagonalWordSearchStateSlicer().setBottomsUp().createSlice(currentState);
    }
}
