import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';

import { FooterButton } from '@/components/footer-button';
import { ListRow } from '@/components/list-row';
import { ProgressBar } from '@/components/progress-bar';
import { findLesson } from '@/lessons';
import { useProgress } from '@/progress';
import { useTheme } from '@/theme';

export default function LessonOverview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const progress = useProgress();
  const lesson = findLesson(id);

  if (!lesson) {
    return <Text style={[styles.text, styles.intro, { color: theme.text }]}>This lesson doesn’t exist.</Text>;
  }

  const total = lesson.steps.length;
  const done = Math.min(progress[lesson.id] ?? 0, total);
  const openStep = (step: number) =>
    router.push({ pathname: '/lesson/[id]/[step]', params: { id: lesson.id, step: String(step) } });

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: lesson.title }} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <Text style={[styles.text, { color: theme.text }]}>{lesson.outcome}</Text>
          <ProgressBar done={done} total={total} />
        </View>
        {lesson.steps.map((step, index) => (
          <View key={step.title}>
            <ListRow
              leading={index < done ? '✓' : String(index + 1)}
              title={step.title}
              // Finished steps and the next one are open; later ones build on them.
              disabled={index > done}
              highlighted={index === done}
              accessibilityLabel={`${index + 1}. ${step.title}${index < done ? ', done' : ''}`}
              onPress={() => openStep(index + 1)}
            />
          </View>
        ))}
        <Text accessibilityRole="header" style={[styles.heading, { color: theme.text }]}>
          Sources
        </Text>
        {lesson.sources.map((source) => (
          <ListRow
            key={source.url}
            role="link"
            title={source.title}
            trailing="↗"
            accessibilityLabel={source.title}
            onPress={() => {
              Linking.openURL(source.url).catch((error) => console.warn('Could not open source', error));
            }}
          />
        ))}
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
  intro: { gap: 16, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  heading: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 6,
  },
});
