// Navigation - NavigationService
// Allows navigating from anywhere (sagas, utils, services) without passing navigation prop
import {
  createNavigationContainerRef,
  CommonActions,
  StackActions,
} from '@react-navigation/native';
import { RootStackParamList } from './types';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

function isReady(): boolean {
  return navigationRef.isReady();
}

function navigate(name: string, params?: Record<string, unknown>): void {
  if (isReady()) {
    navigationRef.dispatch(CommonActions.navigate({ name, params }));
  }
}

function goBack(): void {
  if (isReady() && navigationRef.canGoBack()) {
    navigationRef.goBack();
  }
}

function reset(routeName: keyof RootStackParamList): void {
  if (isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: routeName }],
      }),
    );
  }
}

function push(name: string, params?: Record<string, unknown>): void {
  if (isReady()) {
    navigationRef.dispatch(StackActions.push(name, params));
  }
}

function replace(name: string, params?: Record<string, unknown>): void {
  if (isReady()) {
    navigationRef.dispatch(StackActions.replace(name, params));
  }
}

function popToTop(): void {
  if (isReady()) {
    navigationRef.dispatch(StackActions.popToTop());
  }
}

function getCurrentRoute(): string | undefined {
  if (isReady()) {
    return navigationRef.getCurrentRoute()?.name;
  }
  return undefined;
}

const NavigationService = {
  navigationRef,
  navigate,
  goBack,
  reset,
  push,
  replace,
  popToTop,
  getCurrentRoute,
  isReady,
};

export default NavigationService;
