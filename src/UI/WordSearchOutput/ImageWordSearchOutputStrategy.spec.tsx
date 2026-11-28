/** @jest-environment jsdom */

import { render } from '@testing-library/react';
import { TestUtils } from '../../Rules/TestUtils/TestUtils';
import { WordSearchState } from '../../Rules/WordSearchState/WordSearchState';
import { WordSearchOutputOption } from '../../Rules/WordSearchGenerationOptions/WordSearchGenerationOptions';
import { ImageWordSearchOutputStrategy } from './ImageWordSearchOutputStrategy';

describe('ImageWordSearchOutputStrategy', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('uses the configured font size and scales the image spacing', () => {
    const canvas = document.createElement('canvas');
    const context = {
      fillRect: jest.fn(),
      fillText: jest.fn(),
      measureText: jest.fn().mockReturnValue({ width: 0 }),
    } as unknown as CanvasRenderingContext2D;
    let width = canvas.width;
    Object.defineProperty(canvas, 'width', {
      configurable: true,
      get: () => width,
      set: (value: number) => {
        width = value;
        context.font = '10px sans-serif';
      },
    });
    let height = canvas.height;
    Object.defineProperty(canvas, 'height', {
      configurable: true,
      get: () => height,
      set: (value: number) => {
        height = value;
        context.font = '10px sans-serif';
      },
    });
    jest.spyOn(canvas, 'getContext').mockReturnValue(context);
    jest.spyOn(canvas, 'toDataURL').mockReturnValue('data:image/png;base64,');
    jest.spyOn(document, 'createElement').mockReturnValue(canvas);

    const options = {
      ...TestUtils.createOptions([['A']]),
      outputOption: WordSearchOutputOption.Image,
      fontSize: 20,
      generateKey: false,
    };
    const state = new WordSearchState();
    state.setOptions(options);
    state.seedMatrix([['A']]);

    new ImageWordSearchOutputStrategy().output(state);

    expect(context.font).toBe('20px sans-serif');
    expect(canvas.width).toBe(80);
    expect(canvas.height).toBe(60);
  });

  it('outputs a key image with only cells occupied by placed words', () => {
    const puzzleCanvas = document.createElement('canvas');
    const keyCanvas = document.createElement('canvas');
    const puzzleContextMock = {
      fillRect: jest.fn(),
      fillText: jest.fn(),
      measureText: jest.fn().mockReturnValue({ width: 0 }),
    };
    const keyContextMock = {
      fillRect: jest.fn(),
      fillText: jest.fn(),
      measureText: jest.fn().mockReturnValue({ width: 0 }),
    };
    jest
      .spyOn(puzzleCanvas, 'getContext')
      .mockReturnValue(
        puzzleContextMock as unknown as CanvasRenderingContext2D
      );
    jest
      .spyOn(keyCanvas, 'getContext')
      .mockReturnValue(keyContextMock as unknown as CanvasRenderingContext2D);
    jest
      .spyOn(puzzleCanvas, 'toDataURL')
      .mockReturnValue('data:image/png;base64,puzzle');
    jest
      .spyOn(keyCanvas, 'toDataURL')
      .mockReturnValue('data:image/png;base64,key');
    jest
      .spyOn(document, 'createElement')
      .mockReturnValueOnce(puzzleCanvas)
      .mockReturnValueOnce(keyCanvas);

    const options = {
      ...TestUtils.createOptions([
        ['A', 'B'],
        ['C', 'D'],
      ]),
      outputOption: WordSearchOutputOption.Image,
      fontSize: 10,
      generateKey: true,
    };
    const state = new WordSearchState();
    state.setOptions(options);
    state.seedMatrix([
      ['A', 'B'],
      ['C', 'D'],
    ]);
    state.acceptWord('AB', [
      { row: 0, column: 0 },
      { row: 0, column: 1 },
    ]);
    state.acceptWord('BD', [
      { row: 0, column: 1 },
      { row: 1, column: 1 },
    ]);

    const output = new ImageWordSearchOutputStrategy().output(state);
    const { container } = render(output);

    expect(container.querySelectorAll('img')).toHaveLength(2);
    expect(puzzleContextMock.fillText).toHaveBeenNthCalledWith(
      4,
      'C',
      20,
      40
    );
    expect(puzzleContextMock.fillText).toHaveBeenCalledTimes(5);
    expect(keyContextMock.fillText).toHaveBeenNthCalledWith(1, '', 30, 5);
    expect(keyContextMock.fillText).toHaveBeenNthCalledWith(2, 'A', 20, 20);
    expect(keyContextMock.fillText).toHaveBeenNthCalledWith(3, 'B', 40, 20);
    expect(keyContextMock.fillText).toHaveBeenNthCalledWith(4, 'D', 40, 40);
    expect(keyContextMock.fillText).toHaveBeenCalledTimes(4);
  });

  it('draws cell boundary lines when the grid option is enabled', () => {
    const canvas = document.createElement('canvas');
    const contextMock = {
      beginPath: jest.fn(),
      fillRect: jest.fn(),
      fillText: jest.fn(),
      lineTo: jest.fn(),
      measureText: jest.fn().mockReturnValue({ width: 0 }),
      moveTo: jest.fn(),
      stroke: jest.fn(),
    };
    const context = contextMock as unknown as CanvasRenderingContext2D;
    jest.spyOn(canvas, 'getContext').mockReturnValue(context);
    jest.spyOn(canvas, 'toDataURL').mockReturnValue('data:image/png;base64,');
    jest.spyOn(document, 'createElement').mockReturnValue(canvas);

    const options = {
      ...TestUtils.createOptions([['A', 'B']]),
      showGrid: true,
      fontSize: 10,
    };
    const state = new WordSearchState();
    state.setOptions(options);
    state.seedMatrix([['A', 'B']]);

    new ImageWordSearchOutputStrategy().output(state);

    expect(contextMock.moveTo.mock.calls).toEqual([
      [10, 10],
      [30, 10],
      [50, 10],
      [10, 10],
      [10, 30],
    ]);
    expect(contextMock.lineTo.mock.calls).toEqual([
      [10, 30],
      [30, 30],
      [50, 30],
      [50, 10],
      [50, 30],
    ]);
    expect(contextMock.stroke).toHaveBeenCalledTimes(1);
    expect(context.textBaseline).toBe('middle');
    expect(contextMock.fillText.mock.calls).toEqual([
      ['', 30, 5],
      ['A', 20, 20],
      ['B', 40, 20],
    ]);
  });

  it.each([
    { title: false, showWordList: false, canvasHeight: 60 },
    { title: true, showWordList: false, canvasHeight: 75 },
    { title: false, showWordList: true, canvasHeight: 75 },
    { title: true, showWordList: true, canvasHeight: 90 },
  ])(
    'keeps the grid clear of the image edge and word list with title=$title, word list=$showWordList',
    ({ title, showWordList, canvasHeight }) => {
      const canvas = document.createElement('canvas');
      const textDraws: Array<{ text: string; y: number }> = [];
      const contextMock = {
        beginPath: jest.fn(),
        fillRect: jest.fn(),
        fillText: jest.fn((text: string, _x: number, y: number) => {
          textDraws.push({ text, y });
        }),
        lineTo: jest.fn(),
        measureText: jest.fn().mockReturnValue({ width: 0 }),
        moveTo: jest.fn(),
        stroke: jest.fn(),
      };
      jest
        .spyOn(canvas, 'getContext')
        .mockReturnValue(contextMock as unknown as CanvasRenderingContext2D);
      jest.spyOn(canvas, 'toDataURL').mockReturnValue('data:image/png;base64,');
      jest.spyOn(document, 'createElement').mockReturnValue(canvas);

      const options = {
        ...TestUtils.createOptions([
          ['A', 'B'],
          ['C', 'D'],
        ]),
        showGrid: true,
        showWordList,
        title: title ? 'Puzzle title' : '',
        fontSize: 10,
      };
      const state = new WordSearchState();
      state.setOptions(options);
      state.seedMatrix([
        ['A', 'B'],
        ['C', 'D'],
      ]);
      if (showWordList) {
        state.acceptedWordOverride(['AB']);
      }

      new ImageWordSearchOutputStrategy().output(state);

      const gridBottom = title ? 65 : 50;
      expect(canvas.height).toBe(canvasHeight);
      expect(gridBottom).toBeLessThan(canvas.height);

      if (showWordList) {
        const wordListDraw = textDraws.find(({ text }) => text === 'AB');
        expect(wordListDraw.y).toBeGreaterThan(gridBottom);
      }
    }
  );

  it('centers the word list under the puzzle and sizes the image to its rows', () => {
    const canvas = document.createElement('canvas');
    const wordListXPositions: number[] = [];
    const context = {
      fillRect: jest.fn(),
      fillText: jest.fn((text: string, x: number) => {
        if (text.length > 1) {
          wordListXPositions.push(x);
        }
      }),
      measureText: jest.fn((text: string) => ({ width: text.length * 10 })),
    } as unknown as CanvasRenderingContext2D;
    jest.spyOn(canvas, 'getContext').mockReturnValue(context);
    jest.spyOn(canvas, 'toDataURL').mockReturnValue('data:image/png;base64,');
    jest.spyOn(document, 'createElement').mockReturnValue(canvas);

    const options = {
      ...TestUtils.createOptions([['A', 'B', 'C', 'D']]),
      showWordList: true,
      fontSize: 10,
    };
    const state = new WordSearchState();
    state.setOptions(options);
    state.seedMatrix([['A', 'B', 'C', 'D']]);
    state.acceptedWordOverride(['AA', 'BB', 'CC', 'DD', 'EE']);

    new ImageWordSearchOutputStrategy().output(state);

    expect(canvas.width).toBe(100);
    expect(canvas.height).toBe(90);
    expect(wordListXPositions).toEqual([20, 60, 20, 60, 20]);
  });

  it('keeps long words and the puzzle centered when the word list is wider', () => {
    const canvas = document.createElement('canvas');
    const puzzleXPositions: number[] = [];
    const wordListXPositions: number[] = [];
    const context = {
      fillRect: jest.fn(),
      fillText: jest.fn((text: string, x: number) => {
        if (text.length === 1) {
          puzzleXPositions.push(x);
        } else if (text.length > 1) {
          wordListXPositions.push(x);
        }
      }),
      measureText: jest.fn((text: string) => ({ width: text.length * 10 })),
    } as unknown as CanvasRenderingContext2D;
    jest.spyOn(canvas, 'getContext').mockReturnValue(context);
    jest.spyOn(canvas, 'toDataURL').mockReturnValue('data:image/png;base64,');
    jest.spyOn(document, 'createElement').mockReturnValue(canvas);

    const options = {
      ...TestUtils.createOptions([['A', 'B', 'C', 'D']]),
      showWordList: true,
      fontSize: 10,
    };
    const state = new WordSearchState();
    state.setOptions(options);
    state.seedMatrix([['A', 'B', 'C', 'D']]);
    state.acceptedWordOverride(['ABCDEFGHIJKL']);

    new ImageWordSearchOutputStrategy().output(state);

    expect(canvas.width).toBe(140);
    expect(puzzleXPositions).toEqual([40, 60, 80, 100]);
    expect(wordListXPositions).toEqual([10]);
  });

  it('gives the title matching top and bottom margins', () => {
    const canvas = document.createElement('canvas');
    const textDraws: Array<{ text: string; y: number }> = [];
    const context = {
      fillRect: jest.fn(),
      fillText: jest.fn((text: string, _x: number, y: number) => {
        textDraws.push({ text, y });
      }),
      measureText: jest.fn().mockReturnValue({ width: 0 }),
    } as unknown as CanvasRenderingContext2D;
    jest.spyOn(canvas, 'getContext').mockReturnValue(context);
    jest.spyOn(canvas, 'toDataURL').mockReturnValue('data:image/png;base64,');
    jest.spyOn(document, 'createElement').mockReturnValue(canvas);

    const options = {
      ...TestUtils.createOptions([['A']]),
      title: 'Puzzle title',
      fontSize: 10,
    };
    const state = new WordSearchState();
    state.setOptions(options);
    state.seedMatrix([['A']]);

    new ImageWordSearchOutputStrategy().output(state);

    expect(textDraws).toEqual([
      { text: 'Puzzle title', y: 5 },
      { text: 'A', y: 35 },
    ]);
    expect(canvas.height).toBe(45);
  });

  it('keeps bottom padding after a title, puzzle, and word list', () => {
    const canvas = document.createElement('canvas');
    const textDraws: Array<{ text: string; y: number }> = [];
    const context = {
      fillRect: jest.fn(),
      fillText: jest.fn((text: string, _x: number, y: number) => {
        textDraws.push({ text, y });
      }),
      measureText: jest.fn().mockReturnValue({ width: 0 }),
    } as unknown as CanvasRenderingContext2D;
    jest.spyOn(canvas, 'getContext').mockReturnValue(context);
    jest.spyOn(canvas, 'toDataURL').mockReturnValue('data:image/png;base64,');
    jest.spyOn(document, 'createElement').mockReturnValue(canvas);

    const options = {
      ...TestUtils.createOptions([['A']]),
      title: 'Puzzle title',
      showWordList: true,
      fontSize: 10,
    };
    const state = new WordSearchState();
    state.setOptions(options);
    state.seedMatrix([['A']]);
    state.acceptedWordOverride(['A']);

    new ImageWordSearchOutputStrategy().output(state);

    expect(textDraws).toEqual([
      { text: 'Puzzle title', y: 5 },
      { text: 'A', y: 35 },
      { text: 'A', y: 55 },
    ]);
    expect(canvas.height).toBe(65);
  });
});
