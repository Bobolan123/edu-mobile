import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SectionAccordion } from './SectionAccordion';
import { ICourseSection, ICourseLecture } from '../../types/entities';
import { colors } from '../../theme';

interface LectureListProps {
  sections: ICourseSection[];
  currentLectureId?: string;
  completedLectureIds: string[];
  onLecturePress: (lecture: ICourseLecture) => void;
}

export const LectureList: React.FC<LectureListProps> = ({
  sections,
  currentLectureId,
  completedLectureIds,
  onLecturePress,
}) => {
  return (
    <ScrollView style={styles.container}>
      {sections.map((section) => (
        <SectionAccordion
          key={section.id}
          section={section}
          currentLectureId={currentLectureId}
          completedLectureIds={completedLectureIds}
          onLecturePress={onLecturePress}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
});
