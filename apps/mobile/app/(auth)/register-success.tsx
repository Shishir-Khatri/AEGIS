import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AegisIcon } from '../../src/components/AegisIcon';
import { colors } from '../../src/constants/theme';

function maskMobile(raw?: string): string {
  const clean = (raw ?? '').trim();
  if (clean.length < 4) return '98•••••210';
  return `${clean.slice(0, 2)}•••••${clean.slice(-3)}`;
}

export default function RegisterSuccessScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ name?: string; mobile?: string }>();
  const firstName = (params.name ?? 'Citizen').trim().split(' ')[0];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <View style={styles.hero}>
          <View style={styles.heroCircle}>
            <AegisIcon name="check" size={38} />
          </View>
          <Text style={styles.title}>Account created</Text>
          <Text style={styles.subtitle}>
            Welcome to AEGIS, {firstName}. Take a minute to set up location and notifications so
            reports work smoothly.
          </Text>
        </View>

        <View style={styles.listGroup}>
          <View style={styles.listRow}>
            <View style={styles.iconTile}>
              <AegisIcon name="phoneGreen" size={20} />
            </View>
            <View style={styles.listTextWrap}>
              <Text style={styles.listTitle}>Verified mobile number</Text>
              <Text style={styles.listSubtitle}>{maskMobile(params.mobile)}</Text>
            </View>
            <View style={styles.badge}>
              <View style={styles.badgeDot} />
              <Text style={styles.badgeText}>Verified</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.divider} />
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={() =>
            router.replace({
              pathname: '/(tabs)',
              params: { user: params.name ?? params.mobile ?? 'Citizen' },
            })
          }
        >
          <Text style={styles.primaryButtonText}>Set up my account</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bottomLink}
          activeOpacity={0.7}
          onPress={() => router.replace('/(auth)/login')}
        >
          <Text style={styles.linkText}>Skip to log in</Text>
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    gap: 16,
  },
  hero: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: 16,
  },
  heroCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.successBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 30,
    letterSpacing: -0.24,
    color: colors.ink,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
    textAlign: 'center',
  },
  listGroup: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  iconTile: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.successBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listTextWrap: {
    flex: 1,
    gap: 2,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.ink,
  },
  listSubtitle: {
    fontSize: 13,
    color: colors.muted,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.successBg,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.successInk,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.successInk,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  actions: {
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    gap: 10,
  },
  primaryButton: {
    height: 50,
    borderRadius: 8,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.white,
  },
  bottomLink: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.teal,
  },
});
