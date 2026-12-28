import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { QuizBlock } from '@/components/quiz-block';
import { findLesson } from '@/lessons';
import type { Lesson } from '@/lessons/types';
import { finishStep, useProgress } from '@/progress';
import { mono, useTheme } from '@/theme';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const lesson = findLesson(id);

  if (!lesson || lesson.steps.length === 0) {
    return (
      <Text style={[styles.text, styles.missing, { color: theme.text }]}>
        This lesson isn’t available yet.
      </Text>
    );
  }
  return <LessonSteps key={lesson.id} lesson={lesson} />;
}

function LessonSteps({ lesson }: { lesson: Lesson }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const progress = useProgress();
  const total = lesson.steps.length;
  // Resume where the reader stopped; a finished lesson starts again from the top.
  const [index, setIndex] = useState(() => {
    const done = progress[lesson.id] ?? 0;
    return done < total ? done : 0;
  });
  const [picked, setPicked] = useState<number | null>(null);

  const step = lesson.steps[index];
  const isLast = index === total - 1;
  const blocked = picked === null && step.blocks.some((block) => block.kind === 'quiz');

  function goTo(next: number) {
    setIndex(next);
    setPicked(null);
  }

  function next() {
    finishStep(lesson.id, index);
    if (isLast) router.back();
    else goTo(index + 1);
  }

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: lesson.title }} />
      {/* Keyed by step so each one starts at the top. */}
      <ScrollView key={index} contentContainerStyle={styles.content}>
        <Text style={[styles.count, { color: theme.muted }]}>
          Step {index + 1} of {total}
        </Text>
        <Text accessibilityRole="header" style={[styles.title, { color: theme.text }]}>
          {step.title}
        </Text>
        {step.blocks.map((block, blockIndex) => {
          switch (block.kind) {
            case 'text':
              return (
                <Text key={blockIndex} style={[styles.text, { color: theme.text }]}>
                  {block.body}
                </Text>
              );
            case 'code':
              return (
                <ScrollView
                  key={blockIndex}
                  horizontal
                  style={[styles.code, { backgroundColor: theme.surface, borderColor: theme.border }]}
                  contentContainerStyle={styles.codeContent}
                >
                  <Text style={[styles.codeText, { color: theme.text }]}>{block.code}</Text>
                </ScrollView>
              );
            case 'quiz':
              return <QuizBlock key={blockIndex} quiz={block} picked={picked} onPick={setPicked} />;
          }
        })}
        {isLast && (
          <View style={styles.sources}>
            <Text style={[styles.count, { color: theme.muted }]}>Sources</Text>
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
        )}
      </ScrollView>
      <View style={[styles.footer, { borderColor: theme.border, paddingBottom: insets.bottom + 12 }]}>
        {index > 0 && (
          <Pressable accessibilityRole="button" onPress={() => goTo(index - 1)} style={styles.button}>
            <Text style={[styles.buttonText, { color: theme.accent }]}>Back</Text>
          </Pressable>
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: blocked }}
          disabled={blocked}
          onPress={next}
          style={[styles.button, styles.next, { backgroundColor: blocked ? theme.border : theme.accent }]}
        >
          <Text style={[styles.buttonText, { color: blocked ? theme.muted : theme.onAccent }]}>
            {blocked ? 'Answer to continue' : isLast ? 'Finish lesson' : 'Next'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 16 },
  count: { fontSize: 14, lineHeight: 20 },
  title: { fontSize: 26, lineHeight: 32, fontWeight: '700' },
  text: { fontSize: 17, lineHeight: 26 },
  missing: { padding: 20 },
  code: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 10 },
  codeContent: { padding: 14 },
  codeText: { fontFamily: mono, fontSize: 14, lineHeight: 21 },
  sources: { marginTop: 12, gap: 4 },
  link: { fontSize: 15, lineHeight: 22, paddingVertical: 8, textDecorationLine: 'underline' },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  button: {
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  next: { flex: 1 },
  buttonText: { fontSize: 16, fontWeight: '600' },
});
