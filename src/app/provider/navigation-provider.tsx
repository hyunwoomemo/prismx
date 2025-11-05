import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { navigationRef } from '../../shared/lib/navigationService';

interface NavigationProviderProps {
  children: React.ReactNode;
}

const NavigationProvider = ({ children }: NavigationProviderProps) => {
  return (
    <NavigationContainer ref={navigationRef}>{children}</NavigationContainer>
  );
};

export default NavigationProvider;
