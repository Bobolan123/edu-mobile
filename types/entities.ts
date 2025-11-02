export interface IUser {
  id: number;
  name: string;
  email: string;
  avatar_url?: string;
  bio?: string;
  role?: string;
}

export interface ICourse {
  id: number;
  title: string;
  description: string;
  instructor: IUser;
  thumbnail_url?: string;
  category?: string;
  level?: string;
  price?: number;
}

export interface IEnrollment {
  id: number;
  student: IUser;
  course: ICourse;
  date_enrolled: Date | string;
  progressData: {
    progressPercentage: number;
    completedLecturesCount: number;
    totalLecturesCount: number;
    lastActivity: string;
  };
}

export interface ICourseSection {
  id: string;
  title: string;
  orderIndex: number;
  lectures: ICourseLecture[];
}

export interface ICourseLecture {
  id: string;
  title: string;
  contentType: 'video' | 'quiz';
  durationSeconds: number;
  content: VideoContent;
  orderIndex: number;
  isCompleted?: boolean;
}

export interface VideoContent {
  videoUrl: string;
  thumbnailUrl?: string;
}

export interface IProgressData {
  progressPercentage: number;
  completedLecturesCount: number;
  totalLecturesCount: number;
  lastActivity: string;
  completedLectures: string[];
}
