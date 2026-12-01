/** @jest-environment jsdom */

import * as React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Formik } from 'formik';
import { WordSearchGenerationOptions } from 'src/Rules/WordSearchGenerationOptions/WordSearchGenerationOptions';
import {
  DefaultImageWordSearchGenerationOptions,
  DefaultWordSearchGenerationOptions,
} from './DefaultWordSearchGenerationOptions';
import { WordSearchOutputOption } from 'src/Rules/WordSearchGenerationOptions/WordSearchGenerationOptions';
import { SubmitButton } from './SubmitButton';
import { WordSearchOutputContext } from '../WordSearchOutputContext/WordSearchOutputContext';

jest.mock('../Button/Button.less', () => ({}));
jest.mock('../PlayableWordSearch/PlayableWordSearchComponent.less', () => ({}));

describe('SubmitButton', () => {
  const renderButton = (
    previousOutputOption:
      | typeof WordSearchOutputOption.Image
      | typeof WordSearchOutputOption.Playable
  ) => {
    const previousOptions =
      previousOutputOption === WordSearchOutputOption.Image
        ? {
            ...DefaultWordSearchGenerationOptions,
            ...DefaultImageWordSearchGenerationOptions,
            outputOption: WordSearchOutputOption.Image,
          }
        : {
            ...DefaultWordSearchGenerationOptions,
            ...DefaultImageWordSearchGenerationOptions,
            outputOption: WordSearchOutputOption.Playable,
          };
    const values = {
      ...DefaultWordSearchGenerationOptions,
      ...DefaultImageWordSearchGenerationOptions,
      outputOption: WordSearchOutputOption.Playable,
    };

    const TestApp = () => {
      const [
        wordSearchGenerationOptions,
        setWordSearchGenerationOptions,
      ] = React.useState<WordSearchGenerationOptions>(previousOptions);

      return (
        <WordSearchOutputContext.Provider
          value={{
            wordSearchGenerationOptions,
            setWordSearchGenerationOptions,
          }}
        >
          <output>{wordSearchGenerationOptions?.outputOption ?? 'empty'}</output>
          <Formik initialValues={values} onSubmit={jest.fn()}>
            {(props) => (
              <SubmitButton
                {...props}
                isValid
                touched={{ wordList: true }}
                values={values}
              />
            )}
          </Formik>
        </WordSearchOutputContext.Provider>
      );
    };

    render(<TestApp />);
    fireEvent.click(screen.getByRole('button', { name: 'Generate' }));
  };

  it('clears existing output before submitting a different output mode', () => {
    renderButton(WordSearchOutputOption.Image);
    expect(screen.getByText('empty')).toBeTruthy();
  });

  it('keeps existing output when regenerating in the same mode', () => {
    renderButton(WordSearchOutputOption.Playable);
    expect(screen.getByText(WordSearchOutputOption.Playable)).toBeTruthy();
  });
});
