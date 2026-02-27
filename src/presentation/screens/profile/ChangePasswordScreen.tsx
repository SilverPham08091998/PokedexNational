// Presentation - Change Password Screen (Step 1: Enter current password)
import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Spacing } from '@commons';
import { AppInput, AppText, ScreenContainer } from '@presentation/components';
import { ProfileStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { isValidPassword } from '@utils/validation';
import en from '@locales/en.json';

type Props = ProfileStackScreenProps<ScreenName.ChangePassword>;

const ChangePasswordScreen: React.FC<Props> = ({ navigation }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [error, setError] = useState('');

  const isValid = isValidPassword(currentPassword);

  const handleContinue = useCallback(() => {
    if (!isValid) return;
    setError('');
    navigation.navigate(ScreenName.ChangePasswordNew, { currentPassword });
  }, [isValid, currentPassword, navigation]);

  return (
    <ScreenContainer
      isHeader
      headerTitle={en.change_password_title}
      isFooter
      footerButtonTitle={en.change_password_continue}
      onFooterButtonPress={handleContinue}
      footerButtonDisabled={!isValid}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
      scrollable
      keyboardAvoiding
    >
      <View style={styles.body}>
        <AppText variant="bodySmall" color={Colors.textSecondary} style={styles.subtitle}>
          {en.change_password_current_subtitle}
        </AppText>
        <AppText variant="h2" style={styles.title}>
          {en.change_password_current_title}
        </AppText>

        <AppInput
          placeholder={en.change_password_current_placeholder}
          value={currentPassword}
          onChangeText={(text) => {
            setCurrentPassword(text);
            setError('');
          }}
          isPassword
          autoComplete="current-password"
          returnKeyType="done"
          error={error}
          leftIcon="lock-closed-outline"
        />

        <AppText variant="caption" color={Colors.textSecondary} style={styles.hint}>
          {en.change_password_current_hint}
        </AppText>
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
});

export default ChangePasswordScreen;
