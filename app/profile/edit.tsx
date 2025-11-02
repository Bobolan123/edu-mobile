import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { TextInput, Button, Avatar, Snackbar, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '../../contexts/AuthContext';
import { updateUserProfile, updateUserAvatar } from '../../api/endpoints/users';
import { editProfileSchema, EditProfileFormData } from '../../utils/validation';
import { colors, spacing, typography } from '../../theme';

export default function EditProfileScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { user, updateUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [avatarUri, setAvatarUri] = useState(user?.avatar_url || '');

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EditProfileFormData>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      name: user?.name || '',
      bio: user?.bio || '',
    },
  });

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images' as ImagePicker.MediaTypeOptions,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const uri = result.assets[0].uri;
        setAvatarUri(uri);
        await uploadAvatar(uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      setSnackbarMessage(t('editProfile.updateError'));
    }
  };

  const uploadAvatar = async (uri: string) => {
    if (!user) return;

    try {
      setIsUploadingAvatar(true);

      // Create form data
      const formData = new FormData();
      const filename = uri.split('/').pop() || 'avatar.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';

      formData.append('avatar', {
        uri,
        name: filename,
        type,
      } as any);

      const response = await updateUserAvatar(user.id, formData);

      if (response.statusCode === 200) {
        updateUser({ ...user, avatar_url: response.data.avatar_url });
        setSnackbarMessage(t('editProfile.updateSuccess'));
      }
    } catch (error) {
      console.error('Error uploading avatar:', error);
      setSnackbarMessage(t('editProfile.updateError'));
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const onSubmit = async (data: EditProfileFormData) => {
    if (!user) return;

    try {
      setIsLoading(true);

      const response = await updateUserProfile(user.id, {
        name: data.name,
        bio: data.bio,
      });

      if (response.statusCode === 200) {
        updateUser({ ...user, name: data.name, bio: data.bio });
        setSnackbarMessage(t('editProfile.updateSuccess'));
        setTimeout(() => router.back(), 1500);
      }
    } catch (error: any) {
      console.error('Error updating profile:', error);
      setSnackbarMessage(error.response?.data?.message || t('editProfile.updateError'));
    } finally {
      setIsLoading(false);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.avatarSection}>
            {avatarUri ? (
              <Avatar.Image size={120} source={{ uri: avatarUri }} />
            ) : (
              <Avatar.Text size={120} label={getInitials(user?.name || 'U')} />
            )}

            <Button
              mode="outlined"
              onPress={pickImage}
              loading={isUploadingAvatar}
              disabled={isUploadingAvatar}
              style={styles.changePhotoButton}
            >
              {isUploadingAvatar ? t('editProfile.uploading') : 'Change Photo'}
            </Button>
          </View>

          <View style={styles.form}>
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  label={t('editProfile.name')}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  mode="outlined"
                  error={!!errors.name}
                  style={styles.input}
                />
              )}
            />
            {errors.name && (
              <Text style={styles.errorText}>{errors.name.message}</Text>
            )}

            <TextInput
              label={t('auth.email')}
              value={user?.email}
              mode="outlined"
              disabled
              style={styles.input}
            />

            <Controller
              control={control}
              name="bio"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  label={t('editProfile.bio')}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  mode="outlined"
                  multiline
                  numberOfLines={4}
                  error={!!errors.bio}
                  style={styles.input}
                />
              )}
            />
            {errors.bio && (
              <Text style={styles.errorText}>{errors.bio.message}</Text>
            )}
          </View>
        </ScrollView>

        <View style={styles.actions}>
          <Button
            mode="outlined"
            onPress={() => router.back()}
            style={styles.cancelButton}
          >
            {t('common.cancel')}
          </Button>
          <Button
            mode="contained"
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            disabled={isLoading}
            style={styles.saveButton}
          >
            {t('editProfile.save')}
          </Button>
        </View>
      </KeyboardAvoidingView>

      <Snackbar
        visible={!!snackbarMessage}
        onDismiss={() => setSnackbarMessage('')}
        duration={3000}
      >
        {snackbarMessage}
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: spacing.lg,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  changePhotoButton: {
    marginTop: spacing.md,
  },
  form: {
    flex: 1,
  },
  input: {
    marginBottom: spacing.xs,
  },
  errorText: {
    color: colors.error.main,
    fontSize: typography.caption.fontSize,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.background.paper,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  cancelButton: {
    flex: 1,
  },
  saveButton: {
    flex: 1,
  },
});
