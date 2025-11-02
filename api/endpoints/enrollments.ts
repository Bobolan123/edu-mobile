import apiClient from '../client';
import { ApiResponse, PaginatedResponse, MarkLectureCompleteRequest } from '../../types/api';
import { IEnrollment, IProgressData } from '../../types/entities';

export const getUserEnrollments = async (
  userId: number,
  params?: { search?: string; page?: number; take?: number }
): Promise<ApiResponse<PaginatedResponse<IEnrollment>>> => {
  const response = await apiClient.get<ApiResponse<PaginatedResponse<IEnrollment>>>(
    `/enrollments/user/${userId}/courses`,
    { params }
  );
  return response.data;
};

export const getCourseProgress = async (
  userId: number,
  courseId: number
): Promise<ApiResponse<IProgressData>> => {
  const response = await apiClient.get<ApiResponse<IProgressData>>(
    `/enrollments/user/${userId}/course/${courseId}/progress`
  );
  return response.data;
};

export const markLectureComplete = async (
  enrollmentId: number,
  lectureId: string,
  data: MarkLectureCompleteRequest
): Promise<ApiResponse<any>> => {
  const response = await apiClient.post<ApiResponse<any>>(
    `/enrollments/${enrollmentId}/lectures/${lectureId}/complete`,
    data
  );
  return response.data;
};
