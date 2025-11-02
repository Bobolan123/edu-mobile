export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export const API_TIMEOUT = 30000; // 30 seconds

export const VIDEO_PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'vi', name: 'Tiếng Việt' },
];

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_TAKE: 20,
};

export const IMAGE_PICKER_OPTIONS = {
  mediaTypes: 'images' as const,
  allowsEditing: true,
  aspect: [1, 1] as [number, number],
  quality: 0.8,
};
