// Presentation - Profile Screen (Main profile with settings menu)
import React, { useCallback } from 'react';
import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@lib/hooks';
import { signOutRequest } from '@redux/auth/actions';
import { Colors, Spacing } from '@commons';
import { ScreenContainer, GlobalConfirm, GlobalError } from '@presentation/components';
import { ProfileStackScreenProps } from '@presentation/navigation/types';
import { ScreenName } from '@presentation/navigation/screenName';
import { useBiometricAuth } from '@presentation/hooks';
import en from '@locales/en.json';
import ProfileHeader from './ProfileHeader';
import ProfileSettings from './ProfileSettings';

type Props = ProfileStackScreenProps<ScreenName.ProfileMain>;

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { isAvailable, isEnabled, biometryLabel, biometryIcon, enableBiometric, disableBiometric } =
    useBiometricAuth();

  const handleSignOut = () => {
    GlobalConfirm.show({
      title: en.profile_sign_out,
      message: en.profile_sign_out_confirm,
      cancelText: en.profile_sign_out_cancel,
      okText: en.profile_sign_out,
      destructive: true,
      icon: 'log-out-outline',
      onOk: () => dispatch(signOutRequest()),
    });
  };

  const handleToggleBiometric = useCallback(
    async (value: boolean) => {
      if (value) {
        GlobalConfirm.show({
          title: en.biometric_enable_title.replace('{biometry}', biometryLabel),
          message: en.biometric_enable_desc.replace('{biometry}', biometryLabel),
          cancelText: en.biometric_not_now,
          okText: en.biometric_enable,
          icon: biometryIcon as keyof typeof Ionicons.glyphMap,
          onOk: async () => {
            if (user?.email) {
              const success = await enableBiometric(user.email, '');
              if (!success) {
                GlobalError.show({ message: en.biometric_error });
              }
            }
          },
        });
      } else {
        await disableBiometric();
      }
    },
    [biometryLabel, biometryIcon, enableBiometric, disableBiometric, user],
  );

  return (
    <ScreenContainer
      backgroundColor={Colors.background}
      statusBarStyle="dark-content"
      scrollable
      contentStyle={styles.content}
    >
      <ProfileHeader displayName={user?.displayName} email={user?.email} />

      <ProfileSettings
        onChangeName={() => navigation.navigate(ScreenName.ChangeName)}
        onConfirmEmail={() => navigation.navigate(ScreenName.ConfirmEmail)}
        onChangePassword={() => navigation.navigate(ScreenName.ChangePassword)}
        onSignOut={handleSignOut}
        biometricAvailable={isAvailable}
        biometricEnabled={isEnabled}
        biometryLabel={biometryLabel}
        biometryIcon={biometryIcon}
        onToggleBiometric={handleToggleBiometric}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
});

export default ProfileScreen;
