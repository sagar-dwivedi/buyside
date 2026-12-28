import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';

type Props = {
  label: string;
  /** Less prominent, for when the reader has something to do on the page first. */
  quiet?: boolean;
  onPress: () => void;
};

/** The screen's main action, fixed above the system navigation bar. */
export function FooterButton({ label, quiet = false, onPress }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.footer, { borderColor: theme.border, paddingBottom: insets.bottom + 12 }]}>
      {/* Clips the Android ripple to the rounded corners. */}
      <View style={styles.clip}>
        <Pressable
          accessibilityRole="button"
          onPress={onPress}
          android_ripple={{ color: quiet ? theme.border : theme.ripple }}
          style={({ pressed }) => [
            styles.button,
            quiet
              ? { backgroundColor: theme.surface, borderColor: theme.accent }
              : { backgroundColor: theme.accent, borderColor: theme.accent },
            Platform.OS === 'ios' && pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.label, { color: quiet ? theme.accent : theme.onAccent }]}>{label}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { paddingHorizontal: 20, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth },
  clip: { borderRadius: 12, overflow: 'hidden' },
  button: {
    minHeight: 50,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderWidth: 1.5,
    borderRadius: 12,
  },
  pressed: { opacity: 0.7 },
  label: { fontSize: 17, fontWeight: '600' },
});
