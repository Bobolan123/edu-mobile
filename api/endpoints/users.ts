import apiClient from '../client';
import { ApiResponse, UpdateUserRequest, ChangePasswordRequest } from '../../types/api';
import { IUser } from '../../types/entities';

export const getCurrentUser = async (): Promise<ApiResponse<IUser>> => {
  const response = await apiClient.get<ApiResponse<IUser>>('/users/me');
  return response.data;
};

export const updateUser = async (userId: number, data: UpdateUserRequest): Promise<ApiResponse<IUser>> => {
  const response = await apiClient.patch<ApiResponse<IUser>>(`/users/${userId}`, data);
  return response.data;
};

export const updateUserProfile = async (userId: number, data: UpdateUserRequest): Promise<ApiResponse<IUser>> => {
  const response = await apiClient.patch<ApiResponse<IUser>>(`/users/${userId}`, data);
  return response.data;
};

export const uploadAvatar = async (userId: number, formData: FormData): Promise<ApiResponse<IUser>> => {
  const response = await apiClient.post<ApiResponse<IUser>>(`/users/${userId}/avatar`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const updateUserAvatar = async (userId: number, formData: FormData): Promise<ApiResponse<IUser>> => {
  const response = await apiClient.post<ApiResponse<IUser>>(`/users/${userId}/avatar`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const changePassword = async (data: ChangePasswordRequest): Promise<ApiResponse<void>> => {
  const response = await apiClient.patch<ApiResponse<void>>(`/users/password/${data.id}`, data);
  return response.data;
};

export const updatePassword = async (userId: number, data: ChangePasswordRequest): Promise<ApiResponse<void>> => {
  const response = await apiClient.patch<ApiResponse<void>>(`/users/password/${userId}`, data);
  return response.data;
};
