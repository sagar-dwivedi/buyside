import { lessons } from '.';

test('lesson ids are unique', () => {
  expect(new Set(lessons.map((lesson) => lesson.id)).size).toBe(lessons.length);
});

const written = lessons.filter((lesson) => lesson.steps.length > 0);

test.each(written.map((lesson) => [lesson.id, lesson] as const))(
  '%s has sources and valid quizzes',
  (_, lesson) => {
    expect(lesson.sources.length).toBeGreaterThan(0);
    for (const step of lesson.steps) {
      // The lesson screen tracks a single answer per step.
      const quizzes = step.blocks.filter((block) => block.kind === 'quiz');
      expect(quizzes.length).toBeLessThanOrEqual(1);
      for (const quiz of quizzes) expect(quiz.options[quiz.answer]).toBeDefined();
    }
  },
);
