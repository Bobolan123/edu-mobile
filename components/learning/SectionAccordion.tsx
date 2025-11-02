import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, List, Icon } from 'react-native-paper';
import { ICourseSection, ICourseLecture } from '../../types/entities';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { formatDuration } from '../../utils/formatters';

interface SectionAccordionProps {
  section: ICourseSection;
  currentLectureId?: string;
  completedLectureIds: string[];
  onLecturePress: (lecture: ICourseLecture) => void;
}

export const SectionAccordion: React.FC<SectionAccordionProps> = ({
  section,
  currentLectureId,
  completedLectureIds,
  onLecturePress,
}) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <List.Accordion
      title={section.title}
      expanded={expanded}
      onPress={() => setExpanded(!expanded)}
      style={styles.accordion}
      titleStyle={styles.accordionTitle}
    >
      {section.lectures.map((lecture) => {
        const isCompleted = completedLectureIds.includes(lecture.id);
        const isCurrent = lecture.id === currentLectureId;

        return (
          <TouchableOpacity
            key={lecture.id}
            onPress={() => onLecturePress(lecture)}
            style={[
              styles.lectureItem,
              isCurrent && styles.lectureItemActive,
            ]}
          >
            <View style={styles.lectureIcon}>
              {isCompleted ? (
                <Icon source="check-circle" size={20} color={colors.success.main} />
              ) : (
                <Icon
                  source={lecture.contentType === 'video' ? 'play-circle-outline' : 'quiz'}
                  size={20}
                  color={isCurrent ? colors.primary.main : colors.text.secondary}
                />
              )}
            </View>

            <View style={styles.lectureInfo}>
              <Text
                style={[
                  styles.lectureTitle,
                  isCurrent && styles.lectureTitleActive,
                  isCompleted && styles.lectureTitleCompleted,
                ]}
                numberOfLines={2}
              >
                {lecture.title}
              </Text>
              <Text style={styles.lectureDuration}>
                {formatDuration(lecture.durationSeconds)}
              </Text>
            </View>

            {isCurrent && <View style={styles.currentIndicator} />}
          </TouchableOpacity>
        );
      })}
    </List.Accordion>
  );
};

const styles = StyleSheet.create({
  accordion: {
    backgroundColor: colors.background.paper,
  },
  accordionTitle: {
    fontSize: typography.body1.fontSize,
    fontWeight: '600',
    color: colors.text.primary,
  },
  lectureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingLeft: spacing.xl,
    backgroundColor: colors.background.default,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  lectureItemActive: {
    backgroundColor: colors.primary.light + '20',
    borderLeftColor: colors.primary.main,
  },
  lectureIcon: {
    marginRight: spacing.sm,
  },
  lectureInfo: {
    flex: 1,
  },
  lectureTitle: {
    fontSize: typography.body2.fontSize,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  lectureTitleActive: {
    fontWeight: '600',
    color: colors.primary.main,
  },
  lectureTitleCompleted: {
    color: colors.text.secondary,
  },
  lectureDuration: {
    fontSize: typography.caption.fontSize,
    color: colors.text.secondary,
  },
  currentIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary.main,
  },
});
