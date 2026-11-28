import {
  WordSearchGenerationOptions,
  WordSearchOutputOption,
} from '../WordSearchGenerationOptions/WordSearchGenerationOptions';

/** This class should ONLY be referred to in .spec.ts files! */
export class TestUtils {
  public static createOptions(matrix: string[][]): WordSearchGenerationOptions {
    return {
      alphabetizeWordList: false,
      height: matrix.length,
      width: matrix[0].length,
      showWordList: false,
      showGrid: false,
      title: '',
      wordList: '',
      filterAccidentalProfanity: false,
      allowVertical: true,
      allowBackwards: true,
      allowDiagonal: true,
      allowHorizontal: true,
      allowOverlaps: true,
      zealousOverlaps: false,
      outputOption: WordSearchOutputOption.Image,
      fontSize: 10,
      generateKey: false,
    };
  }

  public static testArrayEquivalency<T>(result: T[], expected: T[]) {
    expect(result.length).toEqual(expected.length);

    expected.forEach((x, i) => {
      expect(x).toEqual(result[i]);
    });
  }
}
