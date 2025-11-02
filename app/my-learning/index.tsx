import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, Text } from 'react-native';
import { Searchbar, IconButton, Menu } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CourseCard } from '../../components/learning/CourseCard';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { EmptyState } from '../../components/common/EmptyState';
import { useAuth } from '../../contexts/AuthContext';
import { getUserEnrollments } from '../../api/endpoints/enrollments';
import { IEnrollment } from '../../types/entities';
import { colors, spacing } from '../../theme';
import { PAGINATION } from '../../constants';

export default function MyLearningScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<IEnrollment[]>([]);
  const [filteredEnrollments, setFilteredEnrollments] = useState<IEnrollment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'inProgress' | 'completed'>('all');
  const [languageMenuVisible, setLanguageMenuVisible] = useState(false);

  useEffect(() => {
    if (user) {
      fetchEnrollments();
    }
  }, [user]);

  useEffect(() => {
    applyFilters();
  }, [enrollments, searchQuery, filter]);

  const fetchEnrollments = async () => {
    if (!user) return;

    try {
      const response = await getUserEnrollments(user.id, {
        page: PAGINATION.DEFAULT_PAGE,
        take: PAGINATION.DEFAULT_TAKE,
      });

      if (response.statusCode === 200) {
        setEnrollments(response.data.result);
      }
    } catch (error) {
      console.error('Error fetching enrollments:', error);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  const applyFilters = () => {
    let filtered = enrollments;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter((enrollment) =>
        enrollment.course.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (filter === 'inProgress') {
      filtered = filtered.filter(
        (enrollment) => enrollment.progressData.progressPercentage > 0 &&
        enrollment.progressData.progressPercentage < 100
      );
    } else if (filter === 'completed') {
      filtered = filtered.filter(
        (enrollment) => enrollment.progressData.progressPercentage === 100
      );
    }

    setFilteredEnrollments(filtered);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchEnrollments();
  };

  const handleCoursePress = (enrollment: IEnrollment) => {
    router.push({
      pathname: '/my-learning/[courseId]',
      params: {
        courseId: enrollment.course.id.toString(),
        enrollmentId: enrollment.id.toString(),
      },
    });
  };

  if (isLoading) {
    return <LoadingSpinner message={t('common.loading')} />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerTitle}>
            <IconButton icon="school" size={28} iconColor={colors.primary.main} />
            <View>
              <View style={styles.titleRow}>
                <Text style={styles.titleText}>{t('myLearning.title')}</Text>
              </View>
            </View>
          </View>
          <View style={styles.headerActions}>
            <Menu
              visible={languageMenuVisible}
              onDismiss={() => setLanguageMenuVisible(false)}
              anchor={
                <IconButton
                  icon="translate"
                  onPress={() => setLanguageMenuVisible(true)}
                />
              }
            >
              <Menu.Item onPress={() => {}} title="English" />
              <Menu.Item onPress={() => {}} title="Tiếng Việt" />
            </Menu>
            <IconButton
              icon="account-circle"
              onPress={() => router.push('/profile')}
            />
          </View>
        </View>

        <Searchbar
          placeholder={t('myLearning.search')}
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />

        <View style={styles.filterChips}>
          <View
            style={[styles.chip, filter === 'all' && styles.chipActive]}
            onTouchEnd={() => setFilter('all')}
          >
            <Text style={styles.chipText}>{t('myLearning.all')}</Text>
          </View>
          <View
            style={[styles.chip, filter === 'inProgress' && styles.chipActive]}
            onTouchEnd={() => setFilter('inProgress')}
          >
            <Text style={styles.chipText}>{t('myLearning.inProgress')}</Text>
          </View>
          <View
            style={[styles.chip, filter === 'completed' && styles.chipActive]}
            onTouchEnd={() => setFilter('completed')}
          >
            <Text style={styles.chipText}>{t('myLearning.completed')}</Text>
          </View>
        </View>
      </View>

      {filteredEnrollments.length === 0 ? (
        <EmptyState
          title={t('myLearning.noCourses')}
          description="Start learning by enrolling in courses from the web application"
        />
      ) : (
        <FlatList
          data={filteredEnrollments}
          renderItem={({ item }) => (
            <CourseCard
              enrollment={item}
              onPress={() => handleCoursePress(item)}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  header: {
    backgroundColor: colors.background.paper,
    paddingBottom: spacing.md,
    elevation: 2,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleText: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.text.primary,
  },
  headerActions: {
    flexDirection: 'row',
  },
  searchBar: {
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    backgroundColor: colors.background.default,
  },
  filterChips: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 20,
    backgroundColor: colors.background.default,
    borderWidth: 1,
    borderColor: colors.border.main,
  },
  chipActive: {
    backgroundColor: colors.primary.main,
    borderColor: colors.primary.main,
  },
  chipText: {
    fontSize: 14,
    color: colors.text.primary,
  },
  listContent: {
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
});
