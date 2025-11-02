import apiClient from '../client';
import {
  ApiResponse,
  LoginRequest,
  LoginResponse,
  GoogleLoginRequest,
  RefreshTokenRequest,
  RefreshTokenResponse,
} from '../../types/api';

export const login = async (data: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
  const response = await apiClient.post<ApiResponse<LoginResponse>>('/auth/login', data);
  return response.data;
};

export const googleLogin = async (data: GoogleLoginRequest): Promise<ApiResponse<LoginResponse>> => {
  const response = await apiClient.post<ApiResponse<LoginResponse>>('/auth/google-login', data);
  return response.data;
};

export const refreshToken = async (data: RefreshTokenRequest): Promise<ApiResponse<RefreshTokenResponse>> => {
  const response = await apiClient.post<ApiResponse<RefreshTokenResponse>>('/auth/refresh', data);
  return response.data;
};
