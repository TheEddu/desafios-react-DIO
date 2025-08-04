import React from 'react'

import { ButtonContainer } from './styles';

function Button({onClick, disabled, children}) {
  return (
    <ButtonContainer onClick={onClick} disabled={disabled}>
       {children}
    </ButtonContainer>
  )
}

export default Button
