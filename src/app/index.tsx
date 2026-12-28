import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { lessons } from '@/lessons';
import { useProgress } from '@/progress';
import { useTheme } from '@/theme';

export default function LessonList() {
  const theme = useTheme();
  const progress = useProgress();
  const insets = useSafeAreaInsets();

  return (
    <FlatList
      data={lessons}
      keyExtractor={(lesson) => lesson.id}
      extraData={progress}
      contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 24 }}
      renderItem={({ item: lesson, index }) => {
        const total = lesson.steps.length;
        const done = Math.min(progress[lesson.id] ?? 0, total);
        const status =
          total === 0 ? 'Not written yet' : done === total ? 'Done' : `${done} of ${total} steps`;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: total === 0 }}
            disabled={total === 0}
            onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })}
            style={({ pressed }) => [styles.row, { borderColor: theme.border }, pressed && styles.pressed]}
          >
            <Text style={[styles.number, { color: total === 0 ? theme.muted : theme.accent }]}>
              {index + 1}
            </Text>
            <View style={styles.body}>
              <Text style={[styles.title, { color: total === 0 ? theme.muted : theme.text }]}>
                {lesson.title}
              </Text>
              <Text style={[styles.outcome, { color: theme.muted }]}>{lesson.outcome}</Text>
              <Text style={[styles.status, { color: total === 0 ? theme.muted : theme.accent }]}>
                {status}
              </Text>
            </View>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 16, paddingVertical: 18, borderBottomWidth: StyleSheet.hairlineWidth },
  pressed: { opacity: 0.6 },
  number: { minWidth: 20, fontSize: 18, lineHeight: 24, fontWeight: '700', fontVariant: ['tabular-nums'] },
  body: { flex: 1, gap: 4 },
  title: { fontSize: 18, lineHeight: 24, fontWeight: '600' },
  outcome: { fontSize: 15, lineHeight: 21 },
  status: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
});
