import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme';

type Props = {
  leading: string;
  title: string;
  detail?: string;
  status?: string;
  disabled?: boolean;
  onPress: () => void;
};

/** A full-width row that opens another screen, with each platform's own press feedback. */
export function ListRow({ leading, title, detail, status, disabled = false, onPress }: Props) {
  const theme = useTheme();
  const accent = disabled ? theme.muted : theme.accent;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      android_ripple={{ color: theme.border }}
      style={({ pressed }) => [
        styles.row,
        Platform.OS === 'ios' && pressed && { backgroundColor: theme.border },
      ]}
    >
      <Text style={[styles.leading, { color: accent }]}>{leading}</Text>
      <View style={styles.body}>
        <Text style={[styles.title, { color: disabled ? theme.muted : theme.text }]}>{title}</Text>
        {detail && <Text style={[styles.detail, { color: theme.muted }]}>{detail}</Text>}
        {status && <Text style={[styles.status, { color: accent }]}>{status}</Text>}
      </View>
      {Platform.OS === 'ios' && !disabled && (
        <Text accessible={false} style={[styles.chevron, { color: theme.muted }]}>
          ›
        </Text>
      )}
    </Pressable>
  );
}

export function RowSeparator() {
  const theme = useTheme();
  return <View style={[styles.separator, { backgroundColor: theme.border }]} />;
}

const styles = StyleSheet.create({
  row: { minHeight: 56, flexDirection: 'row', gap: 16, paddingHorizontal: 20, paddingVertical: 16 },
  leading: { minWidth: 22, fontSize: 18, lineHeight: 24, fontWeight: '700', fontVariant: ['tabular-nums'] },
  body: { flex: 1, gap: 4 },
  title: { fontSize: 18, lineHeight: 24, fontWeight: '600' },
  detail: { fontSize: 15, lineHeight: 21 },
  status: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
  chevron: { alignSelf: 'center', fontSize: 24, lineHeight: 28 },
  separator: { height: StyleSheet.hairlineWidth, marginLeft: 58 },
});
