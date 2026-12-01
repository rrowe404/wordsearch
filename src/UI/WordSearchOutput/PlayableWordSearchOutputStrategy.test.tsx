/** @jest-environment jsdom */

import * as React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { TestUtils } from 'src/Rules/TestUtils/TestUtils';
import { WordSearchState } from 'src/Rules/WordSearchState/WordSearchState';
import { PlayableWordSearchOutputStrategy } from './PlayableWordSearchOutputStrategy';

jest.mock('../PlayableWordSearch/PlayableWordSearchComponent.less', () => ({}));
jest.mock('../SizeTracker/SizeTrackerComponent', () => ({
  SizeTrackerComponent: ({
    children,
    onResize,
  }: {
    children: React.ReactNode;
    onResize: (size: { height: number; width: number }) => void;
  }) => (
    <div>
      <button
        type='button'
        onClick={() => onResize({ height: 300, width: 300 })}
      >
        Measure
      </button>
      {children}
    </div>
  ),
}));

const createState = (matrix: string[][]) => {
  const state = new WordSearchState();
  const options = TestUtils.createOptions(matrix);
  options.wordList = 'wat';
  options.showWordList = true;
  state.setOptions(options);
  state.seedMatrix(matrix);
  state.acceptedWordOverride(['wat']);

  return state;
};

const PlayableOutput: React.FC<{ state: WordSearchState }> = ({ state }) =>
  new PlayableWordSearchOutputStrategy().output(state);

describe('PlayableWordSearchOutputStrategy', () => {
  it('keeps the measured grid size when generating a new puzzle', () => {
    const firstState = createState([['w', 'a', 't']]);
    const secondState = createState([['t', 'a', 'w']]);
    const { container, rerender } = render(
      <PlayableOutput state={firstState} />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Measure' }));
    expect(container.querySelector<HTMLDivElement>('.cell')?.style.width).toBe(
      '50px'
    );

    rerender(<PlayableOutput state={secondState} />);

    expect(container.querySelector<HTMLDivElement>('.cell')?.style.width).toBe(
      '50px'
    );
  });
});
