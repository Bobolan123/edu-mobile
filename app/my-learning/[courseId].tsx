import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { IconButton, Text, Button, Snackbar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { VideoPlayer } from '../../components/learning/VideoPlayer';
import { LectureList } from '../../components/learning/LectureList';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ProgressBar } from '../../components/common/ProgressBar';
import { getCourseContent, getLectureById } from '../../api/endpoints/courseContent';
import { markLectureComplete, getCourseProgress } from '../../api/endpoints/enrollments';
import { useAuth } from '../../contexts/AuthContext';
import { ICourseSection, ICourseLecture, IProgressData } from '../../types/entities';
import { colors, spacing, typography } from '../../theme';

export default function CoursePlayerScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const { courseId, enrollmentId } = useLocalSearchParams<{
    courseId: string;
    enrollmentId: string;
  }>();

  const [sections, setSections] = useState<ICourseSection[]>([]);
  const [currentLecture, setCurrentLecture] = useState<ICourseLecture | null>(null);
  const [progress, setProgress] = useState<IProgressData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showLectureList, setShowLectureList] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  useEffect(() => {
    if (courseId && user) {
      fetchCourseData();
    }
  }, [courseId, user]);

  const fetchCourseData = async () => {
    try {
      setIsLoading(true);

      // Fetch course content
      const contentResponse = await getCourseContent(Number(courseId));
      if (contentResponse.statusCode === 200) {
        setSections(contentResponse.data.sections);

        // Load first lecture of first section
        if (contentResponse.data.sections.length > 0 && contentResponse.data.sections[0].lectures.length > 0) {
          const firstLecture = contentResponse.data.sections[0].lectures[0];
          await loadLecture(firstLecture);
        }
      }

      // Fetch progress data
      if (user) {
        const progressResponse = await getCourseProgress(user.id, Number(courseId));
        if (progressResponse.statusCode === 200) {
          setProgress(progressResponse.data);
        }
      }
    } catch (error) {
      console.error('Error fetching course data:', error);
      setSnackbarMessage('Failed to load course content');
    } finally {
      setIsLoading(false);
    }
  };

  const loadLecture = async (lecture: ICourseLecture) => {
    try {
      const response = await getLectureById(lecture.id);
      if (response.statusCode === 200) {
        setCurrentLecture(response.data);
        setShowLectureList(false);
      }
    } catch (error) {
      console.error('Error loading lecture:', error);
      setSnackbarMessage('Failed to load lecture');
    }
  };

  const handleMarkComplete = async () => {
    if (!currentLecture || !enrollmentId) return;

    try {
      const response = await markLectureComplete(
        Number(enrollmentId),
        currentLecture.id,
        { courseId: Number(courseId) }
      );

      if (response.statusCode === 200 || response.statusCode === 201) {
        setSnackbarMessage('Lecture marked as complete!');

        // Refresh progress
        if (user) {
          const progressResponse = await getCourseProgress(user.id, Number(courseId));
          if (progressResponse.statusCode === 200) {
            setProgress(progressResponse.data);
          }
        }

        // Auto-play next lecture
        playNextLecture();
      }
    } catch (error) {
      console.error('Error marking lecture complete:', error);
      setSnackbarMessage('Failed to mark lecture as complete');
    }
  };

  const playNextLecture = () => {
    if (!currentLecture) return;

    // Find current lecture in sections
    for (const section of sections) {
      const lectureIndex = section.lectures.findIndex((l) => l.id === currentLecture.id);

      if (lectureIndex !== -1) {
        // Check if there's a next lecture in current section
        if (lectureIndex < section.lectures.length - 1) {
          loadLecture(section.lectures[lectureIndex + 1]);
          return;
        } else {
          // Check next section
          const sectionIndex = sections.findIndex((s) => s.id === section.id);
          if (sectionIndex < sections.length - 1 && sections[sectionIndex + 1].lectures.length > 0) {
            loadLecture(sections[sectionIndex + 1].lectures[0]);
            return;
          }
        }
      }
    }

    setSnackbarMessage('You have completed all lectures!');
  };

  if (isLoading) {
    return <LoadingSpinner message={t('common.loading')} />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          onPress={() => router.back()}
          size={24}
        />
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {currentLecture?.title || 'Course Player'}
          </Text>
          {progress && (
            <Text style={styles.progressText}>
              {Math.round(progress.progressPercentage)}% Complete
            </Text>
          )}
        </View>
        <IconButton
          icon={showLectureList ? 'chevron-up' : 'playlist-play'}
          onPress={() => setShowLectureList(!showLectureList)}
          size={24}
        />
      </View>

      {/* Progress Bar */}
      {progress && (
        <ProgressBar progress={progress.progressPercentage} style={styles.progressBar} />
      )}

      <ScrollView style={styles.content}>
        {/* Video Player */}
        {currentLecture && currentLecture.content?.videoUrl && (
          <VideoPlayer
            videoUrl={currentLecture.content.videoUrl}
            onComplete={() => {
              setSnackbarMessage('Lecture completed!');
            }}
          />
        )}

        {/* Lecture Info */}
        <View style={styles.lectureInfo}>
          <Text style={styles.lectureTitle}>{currentLecture?.title}</Text>

          <View style={styles.actionsRow}>
            <Button
              mode="contained"
              onPress={handleMarkComplete}
              style={styles.markCompleteButton}
              icon="check-circle"
            >
              {t('coursePlayer.markComplete') || 'Mark as Complete'}
            </Button>
          </View>
        </View>

        {/* Lecture List */}
        {showLectureList && (
          <View style={styles.lectureListContainer}>
            <Text style={styles.sectionTitle}>
              {t('coursePlayer.lectures') || 'Lectures'}
            </Text>
            <LectureList
              sections={sections}
              currentLectureId={currentLecture?.id}
              completedLectureIds={progress?.completedLectures || []}
              onLecturePress={loadLecture}
            />
          </View>
        )}
      </ScrollView>

      {/* Snackbar */}
      <Snackbar
        visible={!!snackbarMessage}
        onDismiss={() => setSnackbarMessage('')}
        duration={3000}
      >
        {snackbarMessage}
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.paper,
    paddingHorizontal: spacing.xs,
    elevation: 2,
  },
  headerCenter: {
    flex: 1,
    marginHorizontal: spacing.sm,
  },
  headerTitle: {
    fontSize: typography.body1.fontSize,
    fontWeight: '600',
    color: colors.text.primary,
  },
  progressText: {
    fontSize: typography.caption.fontSize,
    color: colors.text.secondary,
  },
  progressBar: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
  },
  content: {
    flex: 1,
  },
  lectureInfo: {
    padding: spacing.md,
    backgroundColor: colors.background.paper,
  },
  lectureTitle: {
    fontSize: typography.h4.fontSize,
    fontWeight: typography.h4.fontWeight,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  markCompleteButton: {
    flex: 1,
  },
  lectureListContainer: {
    marginTop: spacing.md,
    backgroundColor: colors.background.paper,
    padding: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.h4.fontSize,
    fontWeight: typography.h4.fontWeight,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
});
