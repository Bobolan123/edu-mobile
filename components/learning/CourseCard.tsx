import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { ProgressBar } from '../common/ProgressBar';
import { IEnrollment } from '../../types/entities';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { formatRelativeTime } from '../../utils/formatters';

interface CourseCardProps {
  enrollment: IEnrollment;
  onPress: () => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ enrollment, onPress }) => {
  const { t } = useTranslation();
  const { course, progressData } = enrollment;

  return (
    <Card style={styles.card} onPress={onPress}>
      <View style={styles.content}>
        {course.thumbnail_url ? (
          <Image source={{ uri: course.thumbnail_url }} style={styles.thumbnail} />
        ) : (
          <View style={[styles.thumbnail, styles.thumbnailPlaceholder]} />
        )}

        <View style={styles.details}>
          <Text style={styles.title} numberOfLines={2}>
            {course.title}
          </Text>
          <Text style={styles.instructor} numberOfLines={1}>
            {course.instructor.name}
          </Text>

          <View style={styles.progressContainer}>
            <ProgressBar progress={progressData.progressPercentage} height={6} />
          </View>

          <Text style={styles.lecturesInfo}>
            {progressData.completedLecturesCount} / {progressData.totalLecturesCount} {t('coursePlayer.lectures')}
          </Text>

          {progressData.lastActivity && (
            <Text style={styles.lastActivity}>
              {t('myLearning.lastActivity')}: {formatRelativeTime(progressData.lastActivity)}
            </Text>
          )}

          <Button
            mode="contained"
            onPress={onPress}
            style={styles.continueButton}
            contentStyle={styles.buttonContent}
          >
            {t('myLearning.continue')}
          </Button>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: colors.background.paper,
    borderRadius: borderRadius.lg,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    padding: spacing.md,
  },
  thumbnail: {
    width: 120,
    height: 90,
    borderRadius: borderRadius.md,
    backgroundColor: colors.border.light,
  },
  thumbnailPlaceholder: {
    backgroundColor: colors.primary.light + '40',
  },
  details: {
    flex: 1,
    marginLeft: spacing.md,
  },
  title: {
    fontSize: typography.body1.fontSize,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  instructor: {
    fontSize: typography.body2.fontSize,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  progressContainer: {
    marginBottom: spacing.xs,
  },
  lecturesInfo: {
    fontSize: typography.caption.fontSize,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  lastActivity: {
    fontSize: typography.caption.fontSize,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  continueButton: {
    marginTop: spacing.xs,
  },
  buttonContent: {
    paddingVertical: 2,
  },
});
