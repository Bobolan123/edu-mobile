import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ProgressBar as PaperProgressBar, Text } from 'react-native-paper';
import { colors, spacing, typography } from '../../theme';

interface ProgressBarProps {
  progress: number; // 0-100
  showPercentage?: boolean;
  height?: number;
  color?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  showPercentage = true,
  height = 8,
  color = colors.primary.main,
}) => {
  const normalizedProgress = Math.min(Math.max(progress, 0), 100) / 100;

  return (
    <View style={styles.container}>
      <View style={styles.barContainer}>
        <PaperProgressBar
          progress={normalizedProgress}
          color={color}
          style={[styles.bar, { height }]}
        />
      </View>
      {showPercentage && (
        <Text style={styles.percentage}>{Math.round(progress)}%</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  barContainer: {
    flex: 1,
  },
  bar: {
    borderRadius: 4,
    backgroundColor: colors.border.light,
  },
  percentage: {
    fontSize: typography.body2.fontSize,
    fontWeight: '600',
    color: colors.text.secondary,
    minWidth: 40,
    textAlign: 'right',
  },
});
