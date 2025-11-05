import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { useAuth } from '../entities/auth/lib/use-auth';
import AuthStack from './auth-stack';
import MainStack from './main-stack';

const Stack = createNativeStackNavigator();

const RootStack = () => {
  const { isLoggedIn, tempIsLoggedIn } = useAuth();

  console.log('tempIsLoggedIn123', tempIsLoggedIn, isLoggedIn);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {tempIsLoggedIn ? (
        <Stack.Screen name="Main" component={MainStack} />
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
};

export default RootStack;
