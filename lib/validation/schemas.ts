import { z } from 'zod';

export const signUpSchema = z.object({
  email: z.string().email('Invalid email address').max(254),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const signInSchema = z.object({
  email: z.string().email('Invalid email address').max(254),
  password: z.string().min(1, 'Password is required').max(128),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address').max(254),
});

export const resetPasswordSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const profileSchema = z.object({
  display_name: z.string().max(50, 'Display name must be 50 characters or less').optional(),
  bio: z.string().max(500, 'Bio must be 500 characters or less').optional(),
  avatar_url: z.string().url('Invalid URL').max(500).optional().or(z.literal('')),
  is_discoverable: z.boolean().optional(),
  show_display_name: z.boolean().optional(),
  show_bio: z.boolean().optional(),
  show_interests: z.boolean().optional(),
  show_activity: z.boolean().optional(),
  ai_personalization_consent: z.boolean().optional(),
  analytics_consent: z.boolean().optional(),
});

export const interestSelectionSchema = z.object({
  interest_ids: z.array(z.string().uuid()).min(1, 'Select at least one interest').max(20, 'Maximum 20 interests allowed'),
});

export const connectionSchema = z.object({
  connected_user_id: z.string().uuid('Invalid user ID'),
  private_notes: z.string().max(1000, 'Notes must be 1000 characters or less').optional(),
});

export const connectionUpdateSchema = z.object({
  private_notes: z.string().max(1000, 'Notes must be 1000 characters or less').optional(),
});

export const reportSchema = z.object({
  reported_user_id: z.string().uuid('Invalid user ID'),
  reason: z.enum(['harassment', 'spam', 'fake_profile', 'inappropriate_content', 'other']),
  description: z.string().max(1000, 'Description must be 1000 characters or less').optional(),
});

export const blockSchema = z.object({
  blocked_user_id: z.string().uuid('Invalid user ID'),
});

export const consentSchema = z.object({
  consent_type: z.enum(['privacy', 'terms', 'ai_personalization', 'analytics']),
  accepted: z.boolean(),
  policy_version: z.string().min(1).max(50),
});

export const aiGenerateSchema = z.object({
  target_user_id: z.string().uuid('Invalid user ID'),
  context: z.string().max(2000, 'Context must be 2000 characters or less').optional(),
});

export const discoveryFiltersSchema = z.object({
  interests: z.array(z.string().uuid()).optional(),
  min_compatibility: z.number().min(0).max(100).optional(),
  page: z.number().int().min(1).max(100).default(1),
  page_size: z.number().int().min(1).max(50).default(10),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type InterestSelectionInput = z.infer<typeof interestSelectionSchema>;
export type ConnectionInput = z.infer<typeof connectionSchema>;
export type ConnectionUpdateInput = z.infer<typeof connectionUpdateSchema>;
export type ReportInput = z.infer<typeof reportSchema>;
export type BlockInput = z.infer<typeof blockSchema>;
export type ConsentInput = z.infer<typeof consentSchema>;
export type AIGenerateInput = z.infer<typeof aiGenerateSchema>;
export type DiscoveryFiltersInput = z.infer<typeof discoveryFiltersSchema>;