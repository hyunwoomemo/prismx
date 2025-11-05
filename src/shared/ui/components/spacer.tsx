import React from 'react';
import { View } from 'react-native';

interface SpacerProps {
  vertical?: number;
}

const Spacer = ({ vertical = 10 }: SpacerProps) => {
  return <View style={{ height: vertical }} />;
};

export default Spacer;
