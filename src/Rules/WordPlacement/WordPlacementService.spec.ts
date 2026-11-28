import { TestUtils } from '../TestUtils/TestUtils';
import { WordSearchStateFactory } from '../WordSearchState/WordSearchStateFactory';
import { WordPlacementService } from './WordPlacementService';

describe('WordPlacementService', () => {
  let service: WordPlacementService;

  beforeEach(() => {
    service = new WordPlacementService();
  });

  it('should exist', () => {
    expect(service).toBeTruthy();
  });

  it('should not modify the passed-in state', () => {
    const factory = new WordSearchStateFactory();
    const state = factory.createWordSearch(TestUtils.createOptions([[]]));

    const result = service.placeWords(state);

    expect(result).not.toBe(state);
  });

  it('records the grid positions of successfully placed words', () => {
    const options = {
      ...TestUtils.createOptions([['', '', '']]),
      wordList: 'ABC',
      allowBackwards: false,
    };
    const factory = new WordSearchStateFactory();
    const state = factory.createWordSearch(options);

    const result = service.placeWords(state);
    const copiedResult = factory.createWordSearchCopy(result);

    expect(copiedResult.getWordPositions()).toEqual([
      { row: 0, column: 0 },
      { row: 0, column: 1 },
      { row: 0, column: 2 },
    ]);
  });
});
