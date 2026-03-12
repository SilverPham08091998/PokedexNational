import React, { useCallback, useEffect, useState } from 'react';
import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Colors, Spacing } from '@commons';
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

const INPUT_HEIGHT = moderateScale(56);
const ICON_SIZE = moderateScale(20);
const ACTIVE_LABEL_FONT = moderateScale(12);
const INACTIVE_LABEL_FONT = moderateScale(14);
const LABEL_LINE_HEIGHT = moderateScale(20);
// Label rests at vertical center; when active it moves up to sit on the top border
const LABEL_TRANSLATE_Y =
  -(INPUT_HEIGHT / 2 - LABEL_LINE_HEIGHT / 2 + moderateScale(2)) - moderateScale(10);

const ANIM_CONFIG = {
  duration: 200,
  easing: Easing.bezier(0.4, 0, 0.2, 1),
};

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
  placeholder,
  ...textInputProps
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(isPassword);

  const hasValue = !!(value && value.length > 0);
  const isActive = isFocused || hasValue;

  // 0 = resting (placeholder centered), 1 = active (label on border)
  const labelAnim = useSharedValue(hasValue ? 1 : 0);
  // focus state for border/label color
  const focusAnim = useSharedValue(0);

  useEffect(() => {
    const target = hasValue || isFocused ? 1 : 0;
    labelAnim.value = withTiming(target, ANIM_CONFIG);
  }, [hasValue, isFocused, labelAnim]);

  const floatingLabel = placeholder || label || '';

  /* ── Animated styles ─────────────────────────────────────── */
  const animatedLabelPositionStyle = useAnimatedStyle(() => {
    const translateY = interpolate(labelAnim.value, [0, 1], [0, LABEL_TRANSLATE_Y]);
    const scale = interpolate(
      labelAnim.value,
      [0, 1],
      [1, ACTIVE_LABEL_FONT / INACTIVE_LABEL_FONT],
    );
    return {
      transform: [{ translateY }, { scale }],
    };
  });

  const animatedLabelColorStyle = useAnimatedStyle(() => {
    if (error) {
      return { color: Colors.error };
    }
    const color = interpolateColor(focusAnim.value, [0, 1], [Colors.gray, Colors.secondary]);
    return { color };
  });

  const animatedBorderStyle = useAnimatedStyle(() => {
    if (error) {
      return { borderColor: Colors.error };
    }
    const borderColor = interpolateColor(
      focusAnim.value,
      [0, 1],
      [Colors.border, Colors.secondary],
    );
    return { borderColor };
  });

  /* ── Handlers ────────────────────────────────────────────── */
  const handleFocus = useCallback(
    (e: Parameters<NonNullable<TextInputProps['onFocus']>>[0]) => {
      setIsFocused(true);
      focusAnim.value = withTiming(1, ANIM_CONFIG);
      onFocus?.(e);
    },
    [focusAnim, onFocus],
  );

  const handleBlur = useCallback(
    (e: Parameters<NonNullable<TextInputProps['onBlur']>>[0]) => {
      setIsFocused(false);
      focusAnim.value = withTiming(0, ANIM_CONFIG);
      onBlur?.(e);
    },
    [focusAnim, onBlur],
  );

  const toggleSecure = useCallback(() => {
    setIsSecure((prev) => !prev);
  }, []);

  /* ── Right icon ──────────────────────────────────────────── */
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
            size={ICON_SIZE}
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
          <Ionicons name={rightIcon} size={ICON_SIZE} color={Colors.gray} />
        </TouchableOpacity>
      );
    }
    return null;
  };

  /* ── Render ──────────────────────────────────────────────── */
  return (
    <View style={[styles.container, containerStyle]}>
      <Animated.View
        style={[
          styles.inputContainer,
          animatedBorderStyle,
          disabled && styles.inputContainerDisabled,
        ]}
      >
        {/* Left icon */}
        {leftIcon && (
          <View style={styles.leftIconWrap}>
            <Ionicons
              name={leftIcon}
              size={ICON_SIZE}
              color={isFocused ? Colors.secondary : error ? Colors.error : Colors.gray}
            />
          </View>
        )}

        {/* Input area wrapper — contains both floating label and text input */}
        <View style={styles.inputWrap}>
          {/* Floating label */}
          {floatingLabel ? (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.labelContainer,
                { left: leftIcon ? 0 : Spacing.sm },
                animatedLabelPositionStyle,
              ]}
            >
              <View style={[styles.labelBackground, isActive && styles.labelBackgroundActive]}>
                <Animated.Text
                  style={[styles.labelText, animatedLabelColorStyle]}
                  numberOfLines={1}
                >
                  {floatingLabel}
                </Animated.Text>
              </View>
            </Animated.View>
          ) : null}

          <TextInput
            {...textInputProps}
            value={value}
            editable={!disabled}
            secureTextEntry={isSecure}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder=""
            placeholderTextColor="transparent"
            style={[
              styles.input,
              leftIcon && styles.inputWithLeftIcon,
              (isPassword || rightIcon) && styles.inputWithRightIcon,
              disabled && styles.inputDisabled,
              inputStyle,
            ]}
          />
        </View>

        {/* Right icon */}
        {renderRightIcon()}
      </Animated.View>

      {/* Error message */}
      {error ? (
        <AppText variant="caption" color={Colors.error} style={styles.error}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg, // 24px between inputs
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: moderateScale(12),
    borderWidth: 1.5,
    borderColor: Colors.border,
    height: INPUT_HEIGHT,
  },
  inputContainerDisabled: {
    opacity: 0.5,
  },
  leftIconWrap: {
    paddingLeft: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputWrap: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
  },
  labelContainer: {
    position: 'absolute',
    top: 0,
    left: 16,
    height: '100%',
    justifyContent: 'center',
    zIndex: 2,
  },
  labelBackground: {
    paddingHorizontal: moderateScale(4),
    backgroundColor: Colors.white,
  },
  labelBackgroundActive: {
    backgroundColor: Colors.white,
  },
  labelText: {
    fontSize: INACTIVE_LABEL_FONT,
    lineHeight: LABEL_LINE_HEIGHT,
    fontWeight: '400',
    color: Colors.gray,
  },
  input: {
    color: Colors.textPrimary,
    paddingHorizontal: Spacing.md,
    paddingVertical: 0,
    flex: 1,
    height: '100%',
    textAlignVertical: 'center',
    fontSize: moderateScale(16),
  },
  inputWithLeftIcon: {
    paddingLeft: Spacing.sm,
  },
  inputWithRightIcon: {
    paddingRight: 0,
  },
  inputDisabled: {
    color: Colors.gray,
  },
  iconButton: {
    paddingHorizontal: Spacing.md,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    marginTop: Spacing.xs,
    marginLeft: Spacing.xs,
  },
});

export default React.memo(AppInput);
