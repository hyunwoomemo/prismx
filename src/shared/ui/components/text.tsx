import React from 'react';
import { Text as RnText, TextStyle } from 'react-native';

interface TextProps {
  children: React.ReactNode;
  size?: number;
  weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 'bold';
  color?: string;
  style?: TextStyle;
}

const Text = ({ children, size, weight, color, style }: TextProps) => {
  return (
    <RnText style={[{ fontSize: size, fontWeight: weight, color }, style]}>
      {children}
    </RnText>
  );
};

export default Text;
