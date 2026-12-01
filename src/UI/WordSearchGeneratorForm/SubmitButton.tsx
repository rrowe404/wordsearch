import { FormikProps } from 'formik';
import * as React from 'react';
import { WordSearchGeneratorFormState } from './WordSearchGeneratorFormState';
import { ButtonComponent } from '../Button/ReactButtonComponent';
import { WordSearchOutputContext } from '../WordSearchOutputContext/WordSearchOutputContext';

const SubmitButton: React.FC<FormikProps<WordSearchGeneratorFormState>> = ({
  isValid,
  touched,
  values,
}) => {
  const {
    wordSearchGenerationOptions,
    setWordSearchGenerationOptions,
  } = React.useContext(WordSearchOutputContext);

  const clearOutputOnModeChange = () => {
    if (
      wordSearchGenerationOptions &&
      wordSearchGenerationOptions.outputOption !== values.outputOption
    ) {
      setWordSearchGenerationOptions(null);
    }
  };

  return (
    <ButtonComponent
      buttonType='submit'
      color='primary'
      text='Generate'
      disabled={!touched || !isValid}
      onClick={clearOutputOnModeChange}
    />
  );
};

export { SubmitButton };
