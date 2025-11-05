import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { PointHistoryScreen } from '../screens/main';
import PointDetailScreen from '../screens/main/point-detail-screen';

const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#f8fafc' },
      }}
    >
      <Stack.Screen name="PointHistoryScreen" component={PointHistoryScreen} />
      <Stack.Screen name="PointDetailScreen" component={PointDetailScreen} />
    </Stack.Navigator>
  );
};

export default MainStack;
