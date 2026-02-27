import React from 'react';
import { Text, TextStyle, StyleProp, TextProps as RNTextProps } from 'react-native';
import { Typography, Colors } from '@commons';

type TextVariant = keyof typeof Typography;

interface AppTextProps extends RNTextProps {
  variant?: TextVariant;
  color?: string;
  align?: TextStyle['textAlign'];
  style?: StyleProp<TextStyle>;
  children: React.ReactNode;
}

const AppText: React.FC<AppTextProps> = ({
  variant = 'body',
  color = Colors.textPrimary,
  align,
  style,
  children,
  ...rest
}) => {
  return (
    <Text
      style={[Typography[variant], { color }, align ? { textAlign: align } : undefined, style]}
      {...rest}
    >
      {children}
    </Text>
  );
};

export default React.memo(AppText);
