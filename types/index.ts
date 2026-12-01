export interface User {
  id: string;
  email: string;
  email_confirmed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  user_id: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  is_discoverable: boolean;
  show_display_name: boolean;
  show_bio: boolean;
  show_interests: boolean;
  show_activity: boolean;
  ai_personalization_consent: boolean;
  analytics_consent: boolean;
  created_at: string;
  updated_at: string;
}

export interface Interest {
  id: string;
  name: string;
  category: string;
  description: string | null;
  created_at: string;
}

export interface UserInterest {
  user_id: string;
  interest_id: string;
  created_at: string;
}

export interface Connection {
  id: string;
  user_id: string;
  connected_user_id: string;
  compatibility_score: number | null;
  conversation_starters: string[] | null;
  private_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserPreferences {
  user_id: string;
  theme: 'light' | 'dark' | 'system';
  email_notifications: boolean;
  push_notifications: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserConsent {
  id: string;
  user_id: string;
  consent_type: 'privacy' | 'terms' | 'ai_personalization' | 'analytics';
  policy_version: string;
  accepted: boolean;
  accepted_at: string;
  withdrawn_at: string | null;
}

export interface PublicProfile {
  id: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  interests: Interest[];
  compatibility_score: number | null;
  conversation_starters: string[] | null;
}

export interface AuthError {
  message: string;
  status: number;
}

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface Report {
  id: string;
  reporter_id: string;
  reported_user_id: string;
  reason: string;
  description: string | null;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  created_at: string;
}

export interface Block {
  id: string;
  blocker_id: string;
  blocked_id: string;
  created_at: string;
}