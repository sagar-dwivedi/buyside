import { router, Stack, useLocalSearchParams, useNavigation } from 'expo-router';
import { useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';

import { FooterButton } from '@/components/footer-button';
import { ProgressBar } from '@/components/progress-bar';
import { QuizBlock } from '@/components/quiz-block';
import { findLesson } from '@/lessons';
import { finishStep } from '@/progress';
import { mono, useTheme } from '@/theme';

/** One step of a lesson. Each is its own screen, so the system back gesture returns to the previous one. */
export default function LessonStep() {
  const params = useLocalSearchParams<{ id: string; step: string }>();
  const theme = useTheme();
  const navigation = useNavigation();
  const scroll = useRef<ScrollViewInstance>(null);
  const [picked, setPicked] = useState<number | null>(null);

  const lesson = findLesson(params.id);
  const number = Number(params.step);
  const step = lesson?.steps[number - 1];
  if (!lesson || !step) {
    return <Text style={[styles.text, styles.missing, { color: theme.text }]}>This step doesn’t exist.</Text>;
  }

  const total = lesson.steps.length;
  const isLast = number === total;
  const blocked = picked === null && step.blocks.some((block) => block.kind === 'quiz');

  function next() {
    // A second tap during the transition must not open the next step twice.
    if (!lesson || !navigation.isFocused()) return;
    finishStep(lesson.id, number - 1);
    if (isLast) router.dismissTo('/');
    else
      router.push({ pathname: '/lesson/[id]/[step]', params: { id: lesson.id, step: String(number + 1) } });
  }

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: `${number} of ${total}` }} />
      <View style={styles.progress}>
        <ProgressBar done={number} total={total} />
      </View>
      <ScrollView
        ref={scroll}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
        // Answering adds the explanation, which can land below the fold.
        onContentSizeChange={() => {
          if (picked !== null) scroll.current?.scrollToEnd();
        }}
      >
        <Text accessibilityRole="header" style={[styles.title, { color: theme.text }]}>
          {step.title}
        </Text>
        {step.blocks.map((block, index) => {
          switch (block.kind) {
            case 'text':
              return (
                <Text key={index} style={[styles.text, { color: theme.text }]}>
                  {block.body}
                </Text>
              );
            case 'code':
              return (
                <ScrollView
                  key={index}
                  horizontal
                  style={[styles.code, { backgroundColor: theme.surface, borderColor: theme.border }]}
                  contentContainerStyle={styles.codeContent}
                >
                  <Text style={[styles.codeText, { color: theme.text }]}>{block.code}</Text>
                </ScrollView>
              );
            case 'terms':
              return (
                <View key={index} style={styles.terms}>
                  {block.items.map((item) => (
                    <View key={item.term} accessible>
                      <Text style={[styles.text, styles.term, { color: theme.text }]}>{item.term}</Text>
                      <Text style={[styles.text, { color: theme.muted }]}>{item.detail}</Text>
                    </View>
                  ))}
                </View>
              );
            case 'quiz':
              return <QuizBlock key={index} quiz={block} picked={picked} onPick={setPicked} />;
          }
        })}
      </ScrollView>
      <FooterButton
        label={blocked ? 'Answer to continue' : isLast ? 'Finish lesson' : 'Next'}
        disabled={blocked}
        onPress={next}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  progress: { paddingHorizontal: 20, paddingVertical: 8 },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28, gap: 18 },
  title: { fontSize: 26, lineHeight: 32, fontWeight: '700' },
  text: { fontSize: 17, lineHeight: 26 },
  terms: { gap: 16 },
  term: { fontWeight: '600' },
  missing: { padding: 20 },
  code: { flexGrow: 0, borderWidth: StyleSheet.hairlineWidth, borderRadius: 12 },
  codeContent: { padding: 14 },
  codeText: { fontFamily: mono, fontSize: 14, lineHeight: 21 },
});
