/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import NavigationProvider from './src/app/provider/navigation-provider';
import QueryProvider from './src/app/provider/query-provider';
import RootStack from './src/navigations/root-stack';

function App() {
  return (
    <QueryProvider>
      <NavigationProvider>
        <RootStack />
      </NavigationProvider>
    </QueryProvider>
  );
}

export default App;
