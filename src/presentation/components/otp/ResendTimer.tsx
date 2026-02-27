// OTP — Resend Timer Section
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { View } from 'react-native';
import { Colors, Spacing } from '@commons';
import AppText from '../AppText';

interface ResendTimerProps {
  canResend: boolean;
  timer: number;
  onResend: () => void;
  notReceivedText: string;
  resendTimerText: string;
  resendNowText: string;
}

const formatTimer = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const ResendTimer: React.FC<ResendTimerProps> = ({
  canResend,
  timer,
  onResend,
  notReceivedText,
  resendTimerText,
  resendNowText,
}) => (
  <View style={styles.resendContainer}>
    <AppText variant="bodySmall" color={Colors.textSecondary}>
      {notReceivedText}
    </AppText>
    {canResend ? (
      <TouchableOpacity onPress={onResend} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <AppText variant="bodySmall" color={Colors.primary} style={styles.resendLink}>
          {resendNowText}
        </AppText>
      </TouchableOpacity>
    ) : (
      <AppText variant="bodySmall" color={Colors.primary} style={styles.resendLink}>
        {resendTimerText.replace('{seconds}', formatTimer(timer))}
      </AppText>
    )}
  </View>
);

const styles = StyleSheet.create({
  resendContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.xs,
  },
  resendLink: {
    fontWeight: '600',
  },
});

export default React.memo(ResendTimer);
