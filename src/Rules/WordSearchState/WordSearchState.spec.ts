import { TestUtils } from '../TestUtils/TestUtils';
import { WordSearchState } from './WordSearchState';

describe('WordSearchState', () => {
  it('alphabetizes words without regard to case', () => {
    const options = TestUtils.createOptions([[]]);
    options.alphabetizeWordList = true;
    const state = new WordSearchState();
    state.setOptions(options);
    state.acceptWord('CAT');
    state.acceptWord('apple');
    state.acceptWord('Banana');

    expect(state.wordList).toEqual(['apple', 'Banana', 'CAT']);
  });
});
