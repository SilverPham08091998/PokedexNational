// App Entry Point
import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { store } from './redux';
import { RootNavigator } from './presentation/navigation';
import NavigationService from './presentation/navigation/NavigationService';
import { GlobalOverlayProvider, BottomSheetHost } from './presentation/components';

const App: React.FC = () => {
  return (
    <GestureHandlerRootView style={styles.root}>
      <Provider store={store}>
        <SafeAreaProvider>
          <GlobalOverlayProvider>
            <NavigationContainer ref={NavigationService.navigationRef}>
              <StatusBar style="auto" />
              <RootNavigator />
            </NavigationContainer>
            <BottomSheetHost />
          </GlobalOverlayProvider>
        </SafeAreaProvider>
      </Provider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
});

export default App;
