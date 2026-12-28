import { router, Stack, useLocalSearchParams, useNavigation } from 'expo-router';
import { useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';

import { FooterButton } from '@/components/footer-button';
import { ProgressBar } from '@/components/progress-bar';
import { StepContent } from '@/components/step-content';
import { findLesson } from '@/lessons';
import { stepLink } from '@/links';
import { finishStep } from '@/progress';
import { useTheme } from '@/theme';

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
    return <Text style={[styles.missing, { color: theme.text }]}>This step doesn’t exist.</Text>;
  }

  const total = lesson.steps.length;
  const isLast = number === total;
  const blocked = picked === null && step.blocks.some((block) => block.kind === 'quiz');

  function next() {
    // A second tap during the transition must not open the next step twice.
    if (!lesson || !navigation.isFocused()) return;
    finishStep(lesson.id, number);
    if (isLast) router.dismissTo('/');
    else router.push(stepLink(lesson.id, number + 1));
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
        <StepContent blocks={step.blocks} picked={picked} onPick={setPicked} />
      </ScrollView>
      <FooterButton
        label={blocked ? 'Answer to continue' : isLast ? 'Finish lesson' : 'Next'}
        quiet={blocked}
        // The question can be below the fold, so take the reader to it.
        onPress={blocked ? () => scroll.current?.scrollToEnd() : next}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  progress: { paddingHorizontal: 20, paddingVertical: 8 },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28, gap: 18 },
  title: { fontSize: 26, lineHeight: 32, fontWeight: '700' },
  missing: { fontSize: 17, lineHeight: 26, padding: 20 },
});
