import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';

import { FooterButton } from '@/components/footer-button';
import { ListRow, RowSeparator } from '@/components/list-row';
import { findLesson } from '@/lessons';
import { useProgress } from '@/progress';
import { useTheme } from '@/theme';

export default function LessonOverview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const progress = useProgress();
  const lesson = findLesson(id);

  if (!lesson || lesson.steps.length === 0) {
    return (
      <Text style={[styles.text, styles.intro, { color: theme.text }]}>This lesson isn’t available yet.</Text>
    );
  }

  const total = lesson.steps.length;
  const done = Math.min(progress[lesson.id] ?? 0, total);
  const openStep = (step: number) =>
    router.push({ pathname: '/lesson/[id]/[step]', params: { id: lesson.id, step: String(step) } });

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: lesson.title }} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
        <Text style={[styles.text, styles.intro, { color: theme.muted }]}>{lesson.outcome}</Text>
        {lesson.steps.map((step, index) => (
          <View key={step.title}>
            {index > 0 && <RowSeparator />}
            <ListRow
              leading={index < done ? '✓' : String(index + 1)}
              title={step.title}
              // Finished steps and the next one are open; later ones build on them.
              disabled={index > done}
              onPress={() => openStep(index + 1)}
            />
          </View>
        ))}
        <View style={styles.sources}>
          <Text accessibilityRole="header" style={[styles.heading, { color: theme.text }]}>
            Sources
          </Text>
          {lesson.sources.map((source) => (
            <Text
              key={source.url}
              accessibilityRole="link"
              onPress={() => {
                Linking.openURL(source.url).catch((error) => console.warn('Could not open source', error));
              }}
              style={[styles.link, { color: theme.accent }]}
            >
              {source.title}
            </Text>
          ))}
        </View>
      </ScrollView>
      <FooterButton
        label={done === 0 ? 'Start' : done === total ? 'Go through again' : 'Continue'}
        onPress={() => openStep(done === total ? 1 : done + 1)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingBottom: 24 },
  text: { fontSize: 17, lineHeight: 25 },
  intro: { paddingHorizontal: 20, paddingVertical: 12 },
  sources: { paddingHorizontal: 20, paddingTop: 24 },
  heading: { fontSize: 17, lineHeight: 24, fontWeight: '600' },
  link: { fontSize: 16, lineHeight: 24, paddingVertical: 12, textDecorationLine: 'underline' },
});
