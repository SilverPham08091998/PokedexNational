// Presentation - Sign Up Name Screen (Step 3: Name + Submit)
import React, { useState, useMemo, useCallback } from 'react';
import { View, StyleSheet, Modal, ActivityIndicator, Alert } from 'react-native';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { signUpRequest, clearAuthError } from '@redux/auth/actions';
import { Colors, Spacing } from '@commons';
import { AppInput, AppText, ScreenContainer } from '@presentation/components';
import { AuthScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import en from '@locales/en.json';

type SignUpNameScreenProps = AuthScreenProps<ScreenName.SignUpName>;

const SignUpNameScreen: React.FC<SignUpNameScreenProps> = ({ navigation, route }) => {
  const { email, password } = route.params;

  const [displayName, setDisplayName] = useState('');
  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  const isFormFilled = useMemo(() => displayName.trim().length > 0, [displayName]);

  const handleSubmit = useCallback(() => {
    if (!isFormFilled) return;
    dispatch(signUpRequest(email, password));
  }, [isFormFilled, email, password, dispatch]);

  // ─── Handle auth result ──────────────────────────────
  React.useEffect(() => {
    if (isAuthenticated) {
      navigation.navigate(ScreenName.SignUpSuccess);
    }
  }, [isAuthenticated, navigation]);

  React.useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch]);

  return (
    <ScreenContainer
      isHeader
      isFooter
      headerTitle={en.signup_title}
      footerButtonTitle={en.signup_name_submit}
      onFooterButtonPress={handleSubmit}
      footerButtonDisabled={!isFormFilled}
      footerButtonLoading={isLoading}
      backgroundColor={Colors.white}
      statusBarStyle="dark-content"
      scrollable
      keyboardAvoiding
    >
      {/* Title */}
      <View style={styles.titleContainer}>
        <AppText variant="body" color={Colors.textSecondary} style={styles.subtitle}>
          {en.signup_name_subtitle}
        </AppText>
        <AppText variant="h2" style={styles.title}>
          {en.signup_name_title}
        </AppText>
      </View>

      {/* Name input */}
      <View style={styles.formContainer}>
        <AppInput
          placeholder={en.signup_name_placeholder}
          value={displayName}
          onChangeText={setDisplayName}
          autoCapitalize="words"
          autoComplete="name"
          textContentType="name"
          returnKeyType="done"
          leftIcon="person-outline"
          onSubmitEditing={isFormFilled ? handleSubmit : undefined}
        />

        <AppText variant="caption" color={Colors.textSecondary} style={styles.hint}>
          {en.signup_name_hint}
        </AppText>
      </View>

      {/* Loading overlay */}
      <Modal visible={isLoading} transparent animationType="fade">
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={Colors.white} />
        </View>
      </Modal>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  titleContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  subtitle: {
    marginBottom: Spacing.xs,
  },
  title: {
    lineHeight: 36,
  },
  formContainer: {
    paddingHorizontal: Spacing.lg,
  },
  hint: {
    marginTop: -Spacing.sm,
    marginLeft: Spacing.xs,
  },
  loadingOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SignUpNameScreen;
