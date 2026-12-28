import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';

type Props = { label: string; disabled?: boolean; onPress: () => void };

/** The screen's main action, fixed above the system navigation bar. */
export function FooterButton({ label, disabled = false, onPress }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.footer, { borderColor: theme.border, paddingBottom: insets.bottom + 12 }]}>
      {/* Clips the Android ripple to the rounded corners. */}
      <View style={styles.clip}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled }}
          disabled={disabled}
          onPress={onPress}
          android_ripple={{ color: theme.ripple }}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: disabled ? theme.border : theme.accent },
            Platform.OS === 'ios' && pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.label, { color: disabled ? theme.muted : theme.onAccent }]}>{label}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { paddingHorizontal: 20, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth },
  clip: { borderRadius: 12, overflow: 'hidden' },
  button: { minHeight: 50, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  pressed: { opacity: 0.7 },
  label: { fontSize: 17, fontWeight: '600' },
});
