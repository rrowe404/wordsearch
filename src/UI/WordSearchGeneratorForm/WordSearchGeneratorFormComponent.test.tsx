/** @jest-environment jsdom */

import * as React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { WordSearchGenerationOptions } from 'src/Rules/WordSearchGenerationOptions/WordSearchGenerationOptions';
import { WordSearchGeneratorForm } from './WordSearchGeneratorFormComponent';
import { WordSearchOutputContext } from '../WordSearchOutputContext/WordSearchOutputContext';

jest.mock('./WordSearchGeneratorFormStyles.less', () => ({}));
jest.mock('../Button/Button.less', () => ({}));
jest.mock('../Card/Card.less', () => ({}));
jest.mock('../Checkbox/CheckboxStyles.less', () => ({}));
jest.mock('../Dropdown/Dropdown.less', () => ({}));
jest.mock('../InfoPopover/InfoPopover.less', () => ({}));
jest.mock('../Input/ReactInput.less', () => ({}));
jest.mock('../InputList/WordList.less', () => ({}));
jest.mock('./MethodDropdown', () => ({ MethodDropdown: () => null }));
jest.mock('../WordSearchOutput/PlayableWordSearchOutputStrategy', () => ({
  PlayableWordSearchOutputStrategy: { getValue: () => 'playable' },
}));
jest.mock('../WordSearchOutput/ImageWordSearchOutputStrategy', () => ({
  ImageWordSearchOutputStrategy: { getValue: () => 'image' },
}));

describe('WordSearchGeneratorForm', () => {
  it('passes the alphabetize word list option when enabled', async () => {
    const setOptions = jest.fn();
    const { container } = render(
      <WordSearchOutputContext.Provider
        value={{
          wordSearchGenerationOptions: null,
          setWordSearchGenerationOptions: setOptions,
        }}
      >
        <WordSearchGeneratorForm />
      </WordSearchOutputContext.Provider>
    );
    const wordList = container.querySelector<HTMLTextAreaElement>(
      'textarea[name="wordList"]'
    );

    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Alphabetize Word List' })
    );
    fireEvent.change(wordList, { target: { value: 'CAT' } });
    fireEvent.blur(wordList);
    const generateButton = screen.getByRole('button', { name: 'Generate' });
    await waitFor(() =>
      expect(generateButton).toHaveProperty('disabled', false)
    );

    fireEvent.click(generateButton);

    await waitFor(() =>
      expect(setOptions).toHaveBeenCalledWith(
        expect.objectContaining({ alphabetizeWordList: true })
      )
    );
  });

  it('generates again when submitted with unchanged options', async () => {
    const onGenerate = jest.fn();

    const Output = () => {
      const { wordSearchGenerationOptions } = React.useContext(
        WordSearchOutputContext
      );

      React.useEffect(() => {
        if (wordSearchGenerationOptions) {
          onGenerate();
        }
      }, [wordSearchGenerationOptions]);

      return null;
    };

    const TestApp = () => {
      const [options, setOptions] =
        React.useState<WordSearchGenerationOptions>(null);

      return (
        <WordSearchOutputContext.Provider
          value={{
            wordSearchGenerationOptions: options,
            setWordSearchGenerationOptions: setOptions,
          }}
        >
          <WordSearchGeneratorForm />
          <Output />
        </WordSearchOutputContext.Provider>
      );
    };

    const { container } = render(<TestApp />);
    const wordList = container.querySelector<HTMLTextAreaElement>(
      'textarea[name="wordList"]'
    );
    const generateButton = screen.getByRole('button', { name: 'Generate' });

    expect(wordList).not.toBeNull();
    fireEvent.change(wordList, { target: { value: 'CAT' } });
    fireEvent.blur(wordList);
    await waitFor(() =>
      expect(generateButton).toHaveProperty('disabled', false)
    );

    fireEvent.click(generateButton);
    await waitFor(() => expect(onGenerate).toHaveBeenCalledTimes(1));

    fireEvent.click(generateButton);
    await waitFor(() => expect(onGenerate).toHaveBeenCalledTimes(2));
  });
});
