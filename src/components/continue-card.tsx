import { router } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { ProgressBar } from '@/components/progress-bar';
import type { Lesson } from '@/lessons/types';
import { useTheme } from '@/theme';

/** Opens the next unfinished step directly. */
export function ContinueCard({ lesson, done }: { lesson: Lesson; done: number }) {
  const theme = useTheme();
  const total = lesson.steps.length;

  return (
    <View style={styles.clip}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${done === 0 ? 'Start' : 'Continue'} ${lesson.title}, step ${done + 1} of ${total}`}
        onPress={() =>
          router.push({
            pathname: '/lesson/[id]/[step]',
            params: { id: lesson.id, step: String(done + 1) },
          })
        }
        android_ripple={{ color: theme.ripple }}
        style={({ pressed }) => [
          styles.card,
          { backgroundColor: theme.accent },
          Platform.OS === 'ios' && pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.action, { color: theme.onAccent }]}>{done === 0 ? 'Start' : 'Continue'}</Text>
        <Text style={[styles.title, { color: theme.onAccent }]}>{lesson.title}</Text>
        <Text style={[styles.step, { color: theme.onAccent }]}>
          Step {done + 1}: {lesson.steps[done].title}
        </Text>
        <ProgressBar done={done} total={total} color={theme.onAccent} trackColor={theme.onAccentTrack} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  clip: { marginHorizontal: 20, marginTop: 8, borderRadius: 16, overflow: 'hidden' },
  card: { padding: 20, gap: 4 },
  pressed: { opacity: 0.8 },
  action: { fontSize: 15, lineHeight: 20, fontWeight: '600' },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700' },
  step: { fontSize: 16, lineHeight: 22, marginBottom: 14 },
});
