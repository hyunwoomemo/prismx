import React, { Ref } from 'react';
import { TextInput } from 'react-native';

const Input = ({ ...rest }, ref: Ref<TextInput>) => {
  return (
    <TextInput ref={ref} autoCapitalize="none" autoCorrect={false} {...rest} />
  );
};

export default React.forwardRef(Input);
