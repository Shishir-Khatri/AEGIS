import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { AegisIcon } from '../../src/components/AegisIcon';
import { colors } from '../../src/constants/theme';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandRow}>
          <View style={styles.brandTile}>
            <AegisIcon name="shieldBrand" size={24} />
          </View>
          <View>
            <Text style={styles.brandName}>AEGIS</Text>
            <Text style={styles.brandSubtitle}>Emergency response coordination</Text>
          </View>
        </View>

        <View style={styles.pitch}>
          <Text style={styles.pitchTitle}>
            One place to report, verify and follow an emergency.
          </Text>
          <Text style={styles.pitchBody}>
            Share what you see with authorised responders in Nepal and follow every update on your
            report.
          </Text>
        </View>

        <View style={styles.howItWorksCard}>
          <View style={styles.howRow}>
            <AegisIcon name="send" size={22} />
            <View style={styles.howTextWrap}>
              <Text style={styles.howTitle}>Report</Text>
              <Text style={styles.howSubtitle}>
                Describe the incident and confirm where it is.
              </Text>
            </View>
          </View>

          <View style={styles.howDivider} />

          <View style={styles.howRow}>
            <AegisIcon name="shieldMuted" size={22} />
            <View style={styles.howTextWrap}>
              <Text style={styles.howTitle}>Review</Text>
              <Text style={styles.howSubtitle}>
                Authorised responders verify and prioritise.
              </Text>
            </View>
          </View>

          <View style={styles.howDivider} />

          <View style={styles.howRow}>
            <AegisIcon name="bell" size={22} />
            <View style={styles.howTextWrap}>
              <Text style={styles.howTitle}>Follow</Text>
              <Text style={styles.howSubtitle}>See status updates until it is resolved.</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footerDivider} />
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.primaryButtonText}>Log in</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          activeOpacity={0.85}
          onPress={() => router.push('/(auth)/register')}
        >
          <Text style={styles.secondaryButtonText}>Create account</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkButton}
          activeOpacity={0.7}
          onPress={() => router.push('/(auth)/how-it-works')}
        >
          <Text style={styles.linkText}>How AEGIS works</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.navy,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 20,
    gap: 16,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 12,
  },
  brandTile: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.tealTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 2.64,
    color: colors.white,
  },
  brandSubtitle: {
    fontSize: 12,
    color: colors.panelMuted,
  },
  pitch: {
    paddingTop: 28,
    gap: 14,
  },
  pitchTitle: {
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 38,
    letterSpacing: -0.6,
    color: colors.white,
  },
  pitchBody: {
    fontSize: 15,
    lineHeight: 23,
    color: colors.panelBody,
  },
  howItWorksCard: {
    backgroundColor: colors.navyCard,
    borderRadius: 12,
    paddingVertical: 4,
    marginTop: 8,
  },
  howRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  howTextWrap: {
    flex: 1,
    gap: 2,
  },
  howTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
  howSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.howItWorksBody,
  },
  howDivider: {
    height: 1,
    backgroundColor: colors.navyDivider,
  },
  footerDivider: {
    height: 1,
    backgroundColor: colors.navyDivider,
  },
  actions: {
    backgroundColor: colors.navy,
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
  secondaryButton: {
    height: 50,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.ink,
  },
  linkButton: {
    paddingVertical: 6,
    alignItems: 'center',
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.tealLight,
  },
});
