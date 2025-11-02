import apiClient from '../client';
import { ApiResponse } from '../../types/api';
import { ICourseSection, ICourseLecture } from '../../types/entities';

export const getCourseContent = async (
  courseId: number
): Promise<ApiResponse<{ sections: ICourseSection[] }>> => {
  const response = await apiClient.get<ApiResponse<{ sections: ICourseSection[] }>>(
    `/course-content/${courseId}/content`
  );
  return response.data;
};

export const getLectureById = async (lectureId: string): Promise<ApiResponse<ICourseLecture>> => {
  const response = await apiClient.get<ApiResponse<ICourseLecture>>(
    `/course-content/lectures/${lectureId}`
  );
  return response.data;
};

export const getLectureCaptions = async (
  lectureId: string
): Promise<ApiResponse<{ srt?: string; vtt?: string; transcript?: string }>> => {
  const response = await apiClient.get<ApiResponse<{ srt?: string; vtt?: string; transcript?: string }>>(
    `/course-content/lecture/${lectureId}/captions`
  );
  return response.data;
};
