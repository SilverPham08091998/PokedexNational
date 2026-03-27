// Presentation - Change Password New Screen (Step 2: New + Confirm password)
import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Spacing } from '@commons';
import {
  AppInput,
  AppText,
  ScreenContainer,
  GlobalConfirm,
  GlobalError,
} from '@presentation/components';
import { ProfileStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { isValidPassword } from '@utils/validation';
import en from '@locales/en.json';

type Props = ProfileStackScreenProps<ScreenName.ChangePasswordNew>;

const ChangePasswordNewScreen: React.FC<Props> = ({ navigation, route }) => {
  const { currentPassword } = route.params;

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isNewPasswordValid = isValidPassword(newPassword);
  const doPasswordsMatch = newPassword === confirmPassword && confirmPassword.length > 0;
  const isValid = isNewPasswordValid && doPasswordsMatch;

  const getConfirmError = (): string => {
    if (confirmPassword.length === 0) return '';
    if (!doPasswordsMatch) return en.error_password_mismatch;
    return '';
  };

  const handleSave = useCallback(async () => {
    if (!isValid) return;
    setIsLoading(true);

    try {
      // Re-auth with currentPassword, then updatePassword(newPassword)
      void currentPassword; // will be used in Firebase re-auth implementation
      GlobalConfirm.show({
        title: en.change_password_success,
        icon: 'checkmark-circle-outline',
        iconColor: Colors.success,
        okText: 'OK',
        onOk: () => navigation.popTo(ScreenName.ProfileMain),
      });
    } catch {
      GlobalError.show({ message: en.change_password_error_wrong });
    } finally {
      setIsLoading(false);
    }
  }, [isValid, currentPassword, navigation]);

  return (
    <ScreenContainer
      isHeader
      headerTitle={en.change_password_title}
      isFooter
      footerButtonTitle={en.change_password_save}
      onFooterButtonPress={handleSave}
      footerButtonDisabled={!isValid}
      footerButtonLoading={isLoading}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
      scrollable
      keyboardAvoiding
    >
      <View style={styles.body}>
        <AppText variant="bodySmall" color={Colors.textSecondary} style={styles.subtitle}>
          {en.change_password_new_subtitle}
        </AppText>
        <AppText variant="h2" style={styles.title}>
          {en.change_password_new_title}
        </AppText>

        {/* New password */}
        <AppInput
          placeholder={en.change_password_new_placeholder}
          value={newPassword}
          onChangeText={setNewPassword}
          isPassword
          autoComplete="new-password"
          returnKeyType="next"
          leftIcon="lock-closed-outline"
        />
        <AppText variant="caption" color={Colors.textSecondary} style={styles.hint}>
          {en.change_password_new_hint}
        </AppText>

        {/* Confirm new password */}
        <View style={styles.confirmContainer}>
          <AppInput
            placeholder={en.change_password_confirm_placeholder}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            isPassword
            autoComplete="new-password"
            returnKeyType="done"
            leftIcon="lock-closed-outline"
            error={getConfirmError()}
          />
          <AppText variant="caption" color={Colors.textSecondary} style={styles.hint}>
            {en.change_password_confirm_hint}
          </AppText>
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
    marginBottom: Spacing.xs,
  },
  title: {
    marginBottom: Spacing.lg,
  },
  hint: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  confirmContainer: {
    marginTop: Spacing.lg,
  },
});

export default ChangePasswordNewScreen;
