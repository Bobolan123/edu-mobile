import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Avatar, List, Divider, Text, Dialog, Button, Portal } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { changeLanguage } from '../../locales/i18n';
import { colors, spacing, typography } from '../../theme';

export default function ProfileScreen() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [logoutDialogVisible, setLogoutDialogVisible] = useState(false);

  const handleLanguageToggle = async () => {
    const newLang = i18n.language === 'en' ? 'vi' : 'en';
    await changeLanguage(newLang);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setLogoutDialogVisible(false);
      router.replace('/login');
    } catch (error) {
      console.error('Logout error:', error);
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
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.push('/profile/edit')}>
            {user?.avatar_url ? (
              <Avatar.Image size={80} source={{ uri: user.avatar_url }} />
            ) : (
              <Avatar.Text size={80} label={getInitials(user?.name || 'U')} />
            )}
          </TouchableOpacity>

          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        <Divider style={styles.divider} />

        <List.Section>
          <List.Item
            title={t('profile.editProfile')}
            description="Update your profile information"
            left={(props) => <List.Icon {...props} icon="account-edit" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push('/profile/edit')}
            style={styles.listItem}
          />

          <List.Item
            title={t('profile.changePassword')}
            description="Update your password"
            left={(props) => <List.Icon {...props} icon="lock-reset" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push('/profile/password')}
            style={styles.listItem}
          />

          <Divider />

          <List.Item
            title={t('profile.language')}
            description={i18n.language === 'en' ? 'English' : 'Ti¿ng ViÇt'}
            left={(props) => <List.Icon {...props} icon="translate" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={handleLanguageToggle}
            style={styles.listItem}
          />

          <Divider />

          <List.Item
            title={t('profile.about')}
            description="About Mindful Maze"
            left={(props) => <List.Icon {...props} icon="information" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
            style={styles.listItem}
          />

          <List.Item
            title={t('profile.privacy')}
            description="Privacy Policy"
            left={(props) => <List.Icon {...props} icon="shield-lock" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
            style={styles.listItem}
          />

          <List.Item
            title={t('profile.terms')}
            description="Terms of Service"
            left={(props) => <List.Icon {...props} icon="file-document" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
            style={styles.listItem}
          />

          <Divider />

          <List.Item
            title={t('profile.logout')}
            description="Sign out of your account"
            left={(props) => <List.Icon {...props} icon="logout" color={colors.error.main} />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => setLogoutDialogVisible(true)}
            style={styles.listItem}
            titleStyle={styles.logoutText}
          />
        </List.Section>

        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>

      <Portal>
        <Dialog visible={logoutDialogVisible} onDismiss={() => setLogoutDialogVisible(false)}>
          <Dialog.Title>Confirm Logout</Dialog.Title>
          <Dialog.Content>
            <Text>Are you sure you want to logout?</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setLogoutDialogVisible(false)}>Cancel</Button>
            <Button onPress={handleLogout} textColor={colors.error.main}>
              Logout
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  header: {
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.background.paper,
  },
  name: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.text.primary,
    marginTop: spacing.md,
  },
  email: {
    fontSize: typography.body2.fontSize,
    color: colors.text.secondary,
    marginTop: spacing.xs,
  },
  divider: {
    marginVertical: spacing.sm,
  },
  listItem: {
    backgroundColor: colors.background.paper,
    paddingVertical: spacing.xs,
  },
  logoutText: {
    color: colors.error.main,
  },
  version: {
    textAlign: 'center',
    color: colors.text.disabled,
    fontSize: typography.caption.fontSize,
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
});
