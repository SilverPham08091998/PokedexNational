// Presentation - Change Name Screen
import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { useAppSelector } from '@lib/hooks';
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
import en from '@locales/en.json';

type Props = ProfileStackScreenProps<ScreenName.ChangeName>;

const ChangeNameScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAppSelector((state) => state.auth);
  const [name, setName] = useState(user?.displayName || '');
  const [isLoading, setIsLoading] = useState(false);

  const isValid = name.trim().length >= 2;

  const handleSave = useCallback(async () => {
    if (!isValid) return;
    setIsLoading(true);

    try {
      // TODO: call Firebase updateProfile({ displayName: name.trim() })
      GlobalConfirm.show({
        title: en.change_name_success,
        icon: 'checkmark-circle-outline',
        iconColor: Colors.success,
        okText: 'OK',
        onOk: () => navigation.goBack(),
      });
    } catch {
      GlobalError.show({ message: 'Failed to update name.' });
    } finally {
      setIsLoading(false);
    }
  }, [isValid, navigation]);

  return (
    <ScreenContainer
      isHeader
      headerTitle={en.change_name_title}
      isFooter
      footerButtonTitle={en.change_name_save}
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
          {en.change_name_subtitle}
        </AppText>

        <AppInput
          placeholder={en.change_name_placeholder}
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          autoComplete="name"
          returnKeyType="done"
          leftIcon="person-outline"
        />

        <AppText variant="caption" color={Colors.textSecondary} style={styles.hint}>
          {en.change_name_hint}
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
    marginBottom: Spacing.lg,
  },
  hint: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
});

export default ChangeNameScreen;
