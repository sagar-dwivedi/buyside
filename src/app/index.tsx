import { router } from 'expo-router';
import { SectionList, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ContinueCard } from '@/components/continue-card';
import { ListRow } from '@/components/list-row';
import { lessons, sections } from '@/lessons';
import type { Lesson } from '@/lessons/types';
import { useProgress } from '@/progress';
import { useTheme } from '@/theme';

export default function LessonList() {
  const theme = useTheme();
  const progress = useProgress();
  const insets = useSafeAreaInsets();
  const doneIn = (lesson: Lesson) => Math.min(progress[lesson.id] ?? 0, lesson.steps.length);
  const next = lessons.find((lesson) => doneIn(lesson) < lesson.steps.length);

  return (
    <SectionList
      sections={sections}
      keyExtractor={(lesson) => lesson.id}
      extraData={progress}
      stickySectionHeadersEnabled={false}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      ListHeaderComponent={next ? <ContinueCard lesson={next} done={doneIn(next)} /> : undefined}
      renderSectionHeader={({ section }) => (
        <Text accessibilityRole="header" style={[styles.section, { color: theme.text }]}>
          {section.title}
        </Text>
      )}
      renderItem={({ item: lesson }) => {
        const number = lessons.indexOf(lesson) + 1;
        const total = lesson.steps.length;
        const done = doneIn(lesson);
        const status = done === total ? 'done' : `${done} of ${total} steps`;
        return (
          <ListRow
            leading={String(number)}
            title={lesson.title}
            detail={lesson.outcome}
            trailing={done === total ? '✓' : done > 0 ? `${done}/${total}` : undefined}
            accessibilityLabel={`${number}. ${lesson.title}, ${status}`}
            onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })}
          />
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  section: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 6,
  },
});
