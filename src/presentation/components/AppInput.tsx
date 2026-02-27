import React, { useState, useCallback } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StyleProp,
  TextInputProps,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
  Easing,
} from 'react-native-reanimated';
import { Colors, Spacing, Typography } from '@commons';
import { moderateScale } from '@utils/responsive';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';

interface AppInputProps extends Omit<TextInputProps, 'style'> {
  /** Label displayed above the input */
  label?: string;
  /** Error message displayed below the input */
  error?: string;
  /** Whether to show a password toggle icon */
  isPassword?: boolean;
  /** Left icon name (Ionicons) */
  leftIcon?: keyof typeof Ionicons.glyphMap;
  /** Right icon name (Ionicons) — overridden by password toggle when isPassword */
  rightIcon?: keyof typeof Ionicons.glyphMap;
  /** Callback when right icon is pressed */
  onRightIconPress?: () => void;
  /** Container style override */
  containerStyle?: StyleProp<ViewStyle>;
  /** Input style override */
  inputStyle?: StyleProp<TextStyle>;
  /** Whether the input is disabled */
  disabled?: boolean;
}

const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  isPassword = false,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  inputStyle,
  disabled = false,
  onFocus,
  onBlur,
  value,
  ...textInputProps
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(isPassword);
  const focusProgress = useSharedValue(0);

  const animatedBorderStyle = useAnimatedStyle(() => {
    const borderCol = error
      ? Colors.error
      : interpolateColor(focusProgress.value, [0, 1], [Colors.border, Colors.secondary]);
    return { borderColor: borderCol };
  });

  const handleFocus = useCallback(
    (e: Parameters<NonNullable<TextInputProps['onFocus']>>[0]) => {
      setIsFocused(true);
      focusProgress.value = withTiming(1, {
        duration: 250,
        easing: Easing.out(Easing.cubic),
      });
      onFocus?.(e);
    },
    [focusProgress, onFocus],
  );

  const handleBlur = useCallback(
    (e: Parameters<NonNullable<TextInputProps['onBlur']>>[0]) => {
      setIsFocused(false);
      focusProgress.value = withTiming(0, {
        duration: 200,
        easing: Easing.in(Easing.cubic),
      });
      onBlur?.(e);
    },
    [focusProgress, onBlur],
  );

  const toggleSecure = useCallback(() => {
    setIsSecure((prev) => !prev);
  }, []);

  const renderRightIcon = () => {
    if (isPassword) {
      return (
        <TouchableOpacity
          onPress={toggleSecure}
          style={styles.iconButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons
            name={isSecure ? 'eye-off-outline' : 'eye-outline'}
            size={moderateScale(20)}
            color={Colors.gray}
          />
        </TouchableOpacity>
      );
    }

    if (rightIcon) {
      return (
        <TouchableOpacity
          onPress={onRightIconPress}
          style={styles.iconButton}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          disabled={!onRightIconPress}
        >
          <Ionicons name={rightIcon} size={moderateScale(20)} color={Colors.gray} />
        </TouchableOpacity>
      );
    }

    return null;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <AppText
          variant="bodySmall"
          color={isFocused ? Colors.secondary : Colors.textSecondary}
          style={styles.label}
        >
          {label}
        </AppText>
      )}

      <Animated.View
        style={[
          styles.inputContainer,
          animatedBorderStyle,
          isFocused && styles.inputContainerFocused,
          error ? styles.inputContainerError : undefined,
          disabled && styles.inputContainerDisabled,
        ]}
      >
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={moderateScale(20)}
            color={isFocused ? Colors.secondary : Colors.gray}
            style={styles.leftIcon}
          />
        )}

        <TextInput
          {...textInputProps}
          value={value}
          editable={!disabled}
          secureTextEntry={isSecure}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholderTextColor={Colors.gray}
          style={[
            styles.input,
            leftIcon ? styles.inputWithLeftIcon : undefined,
            isPassword || rightIcon ? styles.inputWithRightIcon : undefined,
            disabled && styles.inputDisabled,
            inputStyle,
          ]}
        />

        {renderRightIcon()}
      </Animated.View>

      {error && (
        <AppText variant="caption" color={Colors.error} style={styles.error}>
          {error}
        </AppText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  label: {
    marginBottom: Spacing.xs,
    marginLeft: Spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: moderateScale(52),
  },
  inputContainerFocused: {
    backgroundColor: Colors.white,
  },
  inputContainerError: {
    borderColor: Colors.error,
  },
  inputContainerDisabled: {
    opacity: 0.5,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.textPrimary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
  },
  inputWithLeftIcon: {
    paddingLeft: 0,
  },
  inputWithRightIcon: {
    paddingRight: 0,
  },
  inputDisabled: {
    color: Colors.gray,
  },
  leftIcon: {
    marginLeft: Spacing.md,
    marginRight: Spacing.sm,
  },
  iconButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  error: {
    marginTop: Spacing.xs,
    marginLeft: Spacing.xs,
  },
});

export default React.memo(AppInput);
