import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AegisIcon } from '../../src/components/AegisIcon';
import { colors } from '../../src/constants/theme';
import { clearAuthSession, getAuthSession } from '../../src/services/authStorage';

export default function LoggedInHomeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ user?: string }>();
  const session = getAuthSession();
  const displayName = session?.user.fullName ?? params.user ?? 'AEGIS Citizen';

  function handleLogout() {
    clearAuthSession();
    router.replace('/(auth)/welcome');
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.circle}>
          <AegisIcon name="check" size={38} />
        </View>
        <Text style={styles.title}>Logged in</Text>
        <Text style={styles.subtitle}>
          Signed in as {displayName}. Home &amp; incident features will go here.
        </Text>

        <TouchableOpacity style={styles.logoutButton} activeOpacity={0.85} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  circle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.successBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.ink,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: 16,
  },
  logoutButton: {
    height: 48,
    paddingHorizontal: 28,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink,
  },
});
