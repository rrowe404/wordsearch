import * as React from 'react';

export interface ButtonProps {
    buttonType: 'button' | 'submit';
    text: string;
    color?: string;
    disabled?: boolean;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}
