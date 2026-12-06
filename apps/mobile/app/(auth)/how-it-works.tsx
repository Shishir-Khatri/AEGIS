import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { AegisIcon, type IconName } from '../../src/components/AegisIcon';
import { colors } from '../../src/constants/theme';

interface OnboardingStep {
  icon: IconName;
  circleBg: string;
  title: string;
  description: string;
  showEmergencyNote?: boolean;
}

const STEPS: OnboardingStep[] = [
  {
    icon: 'pinLarge',
    circleBg: '#e5f1f0',
    title: 'Report in under a minute',
    description:
      'Pick a category, describe what happened and confirm the location. Add a photo only if it is safe.',
  },
  {
    icon: 'shieldBlueLarge',
    circleBg: '#e7f1f6',
    title: 'People verify every report',
    description:
      'Authorised responders review reports. Automated suggestions only assist them; a person always decides.',
  },
  {
    icon: 'bellGreenLarge',
    circleBg: '#e7f4ed',
    title: 'Follow every update',
    description:
      'You get a reference number and a clear status: verified, assigned, in progress, resolved.',
    showEmergencyNote: true,
  },
];

export default function HowItWorksScreen() {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);

  const current = STEPS[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === STEPS.length - 1;

  function handlePrimary() {
    if (isLast) {
      router.replace('/(auth)/welcome');
      return;
    }
    setStepIndex((prev) => prev + 1);
  }

  function handleSecondary() {
    if (isFirst) {
      router.back();
      return;
    }
    setStepIndex((prev) => prev - 1);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <View style={styles.dotsRow}>
          {STEPS.map((_, idx) => (
            <View
              key={idx}
              style={[styles.dot, idx === stepIndex ? styles.dotActive : styles.dotInactive]}
            />
          ))}
        </View>

        <View style={styles.hero}>
          <View style={[styles.heroCircle, { backgroundColor: current.circleBg }]}>
            <AegisIcon name={current.icon} size={38} />
          </View>
          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.subtitle}>{current.description}</Text>
        </View>

        {current.showEmergencyNote && (
          <View style={styles.amberAlert}>
            <AegisIcon name="alert" size={20} />
            <Text style={styles.amberText}>
              AEGIS is a coordination tool and does not replace official emergency numbers.
            </Text>
          </View>
        )}
      </View>

      <View style={styles.divider} />
      <View style={styles.actions}>
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.85} onPress={handlePrimary}>
          <Text style={styles.primaryButtonText}>{isLast ? 'Continue' : 'Next'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryLink} activeOpacity={0.7} onPress={handleSecondary}>
          <Text style={styles.secondaryLinkText}>{isFirst ? 'Skip' : 'Back'}</Text>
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
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    width: 22,
    backgroundColor: colors.teal,
  },
  dotInactive: {
    width: 8,
    backgroundColor: '#c9d3d5',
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
  amberAlert: {
    backgroundColor: colors.amberBg,
    borderRadius: 10,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  amberText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    color: colors.slateBody,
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
  secondaryLink: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  secondaryLinkText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.teal,
  },
});
