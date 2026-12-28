import { router } from 'expo-router';
import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ListRow, RowSeparator } from '@/components/list-row';
import { lessons } from '@/lessons';
import { useProgress } from '@/progress';

export default function LessonList() {
  const progress = useProgress();
  const insets = useSafeAreaInsets();

  return (
    <FlatList
      data={lessons}
      keyExtractor={(lesson) => lesson.id}
      extraData={progress}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      ItemSeparatorComponent={RowSeparator}
      renderItem={({ item: lesson, index }) => {
        const total = lesson.steps.length;
        const done = Math.min(progress[lesson.id] ?? 0, total);
        return (
          <ListRow
            leading={String(index + 1)}
            title={lesson.title}
            detail={lesson.outcome}
            status={total === 0 ? 'Not written yet' : done === total ? 'Done' : `${done} of ${total} steps`}
            disabled={total === 0}
            onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })}
          />
        );
      }}
    />
  );
}
