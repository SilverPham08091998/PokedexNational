// Presentation - Confirm Email Screen (shows current email & sends verification code)
import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector } from '@lib/hooks';
import { Colors, Spacing } from '@commons';
import { moderateScale } from '@utils/responsive';
import { AppText, ScreenContainer } from '@presentation/components';
import { ProfileStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import en from '@locales/en.json';

type Props = ProfileStackScreenProps<ScreenName.ConfirmEmail>;

const ConfirmEmailScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAppSelector((state) => state.auth);
  const email = user?.email || '';
  const [isLoading, setIsLoading] = useState(false);

  const handleSendCode = useCallback(async () => {
    setIsLoading(true);
    try {
      // TODO: Send email verification via Firebase
      navigation.navigate(ScreenName.ConfirmEmailOTP, { email });
    } catch {
      // handle error
    } finally {
      setIsLoading(false);
    }
  }, [email, navigation]);

  return (
    <ScreenContainer
      isHeader
      headerTitle={en.confirm_email_title}
      isFooter
      footerButtonTitle={en.confirm_email_send}
      onFooterButtonPress={handleSendCode}
      footerButtonLoading={isLoading}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
      scrollable
    >
      <View style={styles.body}>
        <AppText variant="bodySmall" color={Colors.textSecondary} style={styles.subtitle}>
          {en.confirm_email_subtitle}
        </AppText>
        <AppText variant="body" color={Colors.textSecondary} style={styles.description}>
          {en.confirm_email_desc}
        </AppText>

        {/* Current email display */}
        <View style={styles.emailCard}>
          <View style={styles.emailIconContainer}>
            <Ionicons name="mail-outline" size={moderateScale(20)} color={Colors.primary} />
          </View>
          <View style={styles.emailTextContainer}>
            <AppText variant="caption" color={Colors.textSecondary}>
              {en.confirm_email_current}
            </AppText>
            <AppText variant="body" style={styles.emailText}>
              {email}
            </AppText>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
  },
  subtitle: {
    marginBottom: Spacing.sm,
  },
  description: {
    marginBottom: Spacing.xl,
    lineHeight: 22,
  },
  emailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    borderRadius: moderateScale(12),
    padding: Spacing.md,
    gap: Spacing.md,
  },
  emailIconContainer: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emailTextContainer: {
    flex: 1,
  },
  emailText: {
    fontWeight: '600',
    marginTop: moderateScale(2),
  },
});

export default ConfirmEmailScreen;
