import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  StyleProp,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@commons';

interface ScreenContainerProps {
  children: React.ReactNode;
  /** Header slot — rendered above content */
  header?: React.ReactNode;
  /** Footer slot — rendered below content, always at bottom */
  footer?: React.ReactNode;
  /** Background color, defaults to Colors.background */
  backgroundColor?: string;
  /** Apply safe-area padding on top, default true */
  safeTop?: boolean;
  /** Apply safe-area padding on bottom, default true */
  safeBottom?: boolean;
  /** Wrap content in a ScrollView, default false */
  scrollable?: boolean;
  /** Handle keyboard avoidance, default false */
  keyboardAvoiding?: boolean;
  /** Custom style for the outer container */
  style?: StyleProp<ViewStyle>;
  /** Custom style for the content area */
  contentStyle?: StyleProp<ViewStyle>;
  /** StatusBar style */
  statusBarStyle?: 'light-content' | 'dark-content' | 'default';
  /** Hide status bar */
  statusBarHidden?: boolean;
}

const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  header,
  footer,
  backgroundColor = Colors.background,
  safeTop = true,
  safeBottom = true,
  scrollable = false,
  keyboardAvoiding = false,
  style,
  contentStyle,
  statusBarStyle = 'dark-content',
  statusBarHidden = false,
}) => {
  const insets = useSafeAreaInsets();

  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor,
    paddingTop: safeTop ? insets.top : 0,
    paddingBottom: safeBottom ? insets.bottom : 0,
  };

  const renderContent = () => {
    if (scrollable) {
      return (
        <ScrollView
          style={styles.flex}
          contentContainerStyle={[styles.scrollContent, contentStyle]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      );
    }

    return <View style={[styles.flex, contentStyle]}>{children}</View>;
  };

  const body = (
    <View style={[containerStyle, style]}>
      <StatusBar
        barStyle={statusBarStyle}
        hidden={statusBarHidden}
        backgroundColor={backgroundColor}
      />
      {header && <View style={styles.header}>{header}</View>}
      {renderContent()}
      {footer && <View style={styles.footer}>{footer}</View>}
    </View>
  );

  if (keyboardAvoiding) {
    return (
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {body}
      </KeyboardAvoidingView>
    );
  }

  return body;
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    zIndex: 10,
  },
  footer: {
    zIndex: 10,
  },
});

export default React.memo(ScreenContainer);
