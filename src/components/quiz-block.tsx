import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Quiz } from '@/lessons/types';
import { useTheme } from '@/theme';

type Props = { quiz: Quiz; picked: number | null; onPick: (index: number) => void };

export function QuizBlock({ quiz, picked, onPick }: Props) {
  const theme = useTheme();
  const answered = picked !== null;

  return (
    <View style={styles.quiz}>
      <Text style={[styles.prompt, { color: theme.text }]}>{quiz.prompt}</Text>
      {quiz.options.map((option, index) => {
        const mark = !answered ? '' : index === quiz.answer ? '✓' : index === picked ? '✗' : '';
        const color = mark === '✓' ? theme.correct : mark === '✗' ? theme.wrong : theme.border;
        const result = mark === '✓' ? ', correct answer' : mark === '✗' ? ', your answer, incorrect' : '';
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityLabel={option + result}
            accessibilityState={{ disabled: answered, selected: index === picked }}
            disabled={answered}
            onPress={() => onPick(index)}
            android_ripple={{ color: theme.border }}
            style={({ pressed }) => [
              styles.option,
              { backgroundColor: theme.surface, borderColor: pressed ? theme.accent : color },
            ]}
          >
            <Text style={[styles.optionText, { color: theme.text }]}>{option}</Text>
            {mark !== '' && <Text style={[styles.mark, { color }]}>{mark}</Text>}
          </Pressable>
        );
      })}
      {answered && (
        <View accessibilityLiveRegion="polite">
          <Text style={[styles.why, { color: theme.text }]}>
            <Text style={styles.bold}>{picked === quiz.answer ? 'Correct. ' : 'Not quite. '}</Text>
            {quiz.why}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  quiz: { gap: 10, marginTop: 8 },
  prompt: { fontSize: 17, lineHeight: 24, fontWeight: '600' },
  option: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1.5,
    borderRadius: 10,
    // Clips the Android ripple to the rounded corners.
    overflow: 'hidden',
  },
  optionText: { flex: 1, fontSize: 16, lineHeight: 22 },
  mark: { fontSize: 18, fontWeight: '700' },
  why: { fontSize: 16, lineHeight: 24 },
  bold: { fontWeight: '700' },
});
