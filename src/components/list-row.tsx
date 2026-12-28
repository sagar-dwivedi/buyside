import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme';

type Props = {
  leading?: string;
  title: string;
  detail?: string;
  /** Short state shown at the end of the row, such as "2/5". */
  trailing?: string;
  /** Draws attention to the row to open next. */
  highlighted?: boolean;
  disabled?: boolean;
  role?: 'button' | 'link';
  accessibilityLabel?: string;
  onPress: () => void;
};

/** A full-width row that opens something, with each platform's own press feedback. */
export function ListRow({
  leading,
  title,
  detail,
  trailing,
  highlighted = false,
  disabled = false,
  role = 'button',
  accessibilityLabel,
  onPress,
}: Props) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole={role}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      android_ripple={{ color: theme.border }}
      style={({ pressed }) => [
        styles.row,
        Platform.OS === 'ios' && pressed && { backgroundColor: theme.border },
      ]}
    >
      {leading !== undefined && (
        <Text style={[styles.leading, { color: disabled ? theme.muted : theme.accent }]}>{leading}</Text>
      )}
      <View style={styles.body}>
        <Text
          style={[
            styles.title,
            highlighted && styles.highlighted,
            { color: disabled ? theme.muted : theme.text },
          ]}
        >
          {title}
        </Text>
        {detail && <Text style={[styles.detail, { color: theme.muted }]}>{detail}</Text>}
      </View>
      {trailing && (
        <Text style={[styles.trailing, { color: disabled ? theme.muted : theme.accent }]}>{trailing}</Text>
      )}
      {Platform.OS === 'ios' && !disabled && role === 'button' && (
        <Text accessible={false} style={[styles.chevron, { color: theme.muted }]}>
          ›
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 14,
    paddingHorizontal: 20,
    paddingVertical: 13,
  },
  leading: { width: 24, fontSize: 16, lineHeight: 24, fontWeight: '600', fontVariant: ['tabular-nums'] },
  body: { flex: 1, gap: 2 },
  title: { fontSize: 17, lineHeight: 24, fontWeight: '500' },
  highlighted: { fontWeight: '700' },
  detail: { fontSize: 15, lineHeight: 21 },
  trailing: { fontSize: 15, lineHeight: 24, fontWeight: '600', fontVariant: ['tabular-nums'] },
  chevron: { fontSize: 22, lineHeight: 24 },
});
