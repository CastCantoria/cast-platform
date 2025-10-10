export const USER_ROLES = {
  ADMIN: 'ADMIN',
  MEMBER: 'MEMBER',
  USER: 'USER'
};

export const MEDIA_TYPES = {
  IMAGE: 'IMAGE',
  VIDEO: 'VIDEO',
  AUDIO: 'AUDIO',
  DOCUMENT: 'DOCUMENT'
};

export const EVENT_CATEGORIES = [
  'concert',
  'repetition',
  'liturgie',
  'festival',
  'autre'
];

export const REPERTOIRE_PERIODS = [
  'grégorien',
  'renaissance',
  'baroque',
  'classique',
  'romantique',
  'moderne',
  'contemporain'
];

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile'
  },
  EVENTS: '/events',
  MEDIA: '/media',
  POSTS: '/pages/posts'
};