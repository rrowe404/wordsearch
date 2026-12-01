import React from 'react';
import { WordSearchGenerationOptions } from 'src/Rules/WordSearchGenerationOptions/WordSearchGenerationOptions';

interface WordSearchOutputContextInterface {
  wordSearchGenerationOptions: WordSearchGenerationOptions | null;
  setWordSearchGenerationOptions: (
    options: WordSearchGenerationOptions | null
  ) => void;
}

const WordSearchOutputContext =
  React.createContext<WordSearchOutputContextInterface>({
    wordSearchGenerationOptions: null,
    setWordSearchGenerationOptions: () => null,
  });

export { WordSearchOutputContext };
