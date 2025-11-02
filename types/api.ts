export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  result: T[];
  total: number;
  page: number;
  take: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  user: {
    id: number;
    name: string;
    email: string;
    avatar_url?: string;
    role: string;
  };
}

export interface GoogleLoginRequest {
  email: string;
  name: string;
  googleId: string;
}

export interface RefreshTokenRequest {
  refresh_token: string;
}

export interface RefreshTokenResponse {
  access_token: string;
  refresh_token: string;
}

export interface MarkLectureCompleteRequest {
  courseId: number;
}

export interface UpdateUserRequest {
  name?: string;
  bio?: string;
}

export interface ChangePasswordRequest {
  id: number;
  password: string;
  newPassword: string;
}
