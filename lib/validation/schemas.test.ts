import {
  signUpSchema,
  signInSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  profileSchema,
  interestSelectionSchema,
  connectionSchema,
  reportSchema,
  blockSchema,
  consentSchema,
  aiGenerateSchema,
  discoveryFiltersSchema,
} from '@/lib/validation/schemas';

describe('Validation Schemas', () => {
  describe('signUpSchema', () => {
    it('validates valid signup data', () => {
      const result = signUpSchema.safeParse({
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      });
      expect(result.success).toBe(true);
    });

    it('rejects invalid email', () => {
      const result = signUpSchema.safeParse({
        email: 'invalid-email',
        password: 'password123',
        confirmPassword: 'password123',
      });
      expect(result.success).toBe(false);
    });

    it('rejects short password', () => {
      const result = signUpSchema.safeParse({
        email: 'test@example.com',
        password: 'short',
        confirmPassword: 'short',
      });
      expect(result.success).toBe(false);
    });

    it('rejects mismatched passwords', () => {
      const result = signUpSchema.safeParse({
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'different',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('signInSchema', () => {
    it('validates valid signin data', () => {
      const result = signInSchema.safeParse({
        email: 'test@example.com',
        password: 'password123',
      });
      expect(result.success).toBe(true);
    });

    it('rejects missing password', () => {
      const result = signInSchema.safeParse({
        email: 'test@example.com',
        password: '',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('forgotPasswordSchema', () => {
    it('validates valid email', () => {
      const result = forgotPasswordSchema.safeParse({
        email: 'test@example.com',
      });
      expect(result.success).toBe(true);
    });

    it('rejects invalid email', () => {
      const result = forgotPasswordSchema.safeParse({
        email: 'invalid',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('resetPasswordSchema', () => {
    it('validates valid reset data', () => {
      const result = resetPasswordSchema.safeParse({
        password: 'newpassword123',
        confirmPassword: 'newpassword123',
      });
      expect(result.success).toBe(true);
    });

    it('rejects mismatched passwords', () => {
      const result = resetPasswordSchema.safeParse({
        password: 'newpassword123',
        confirmPassword: 'different',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('profileSchema', () => {
    it('validates valid profile data', () => {
      const result = profileSchema.safeParse({
        display_name: 'John Doe',
        bio: 'Software developer',
        avatar_url: 'https://example.com/avatar.png',
        is_discoverable: true,
        show_display_name: true,
        show_bio: true,
        show_interests: true,
        show_activity: false,
        ai_personalization_consent: true,
        analytics_consent: false,
      });
      expect(result.success).toBe(true);
    });

    it('rejects long display_name', () => {
      const result = profileSchema.safeParse({
        display_name: 'a'.repeat(51),
      });
      expect(result.success).toBe(false);
    });

    it('rejects long bio', () => {
      const result = profileSchema.safeParse({
        bio: 'a'.repeat(501),
      });
      expect(result.success).toBe(false);
    });

    it('rejects invalid avatar_url', () => {
      const result = profileSchema.safeParse({
        avatar_url: 'not-a-url',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('interestSelectionSchema', () => {
    it('validates valid interest selection', () => {
      const result = interestSelectionSchema.safeParse({
        interest_ids: ['123e4567-e89b-12d3-a456-426614174000'],
      });
      expect(result.success).toBe(true);
    });

    it('rejects empty selection', () => {
      const result = interestSelectionSchema.safeParse({
        interest_ids: [],
      });
      expect(result.success).toBe(false);
    });

    it('rejects too many interests', () => {
      const result = interestSelectionSchema.safeParse({
        interest_ids: Array(21).fill('123e4567-e89b-12d3-a456-426614174000'),
      });
      expect(result.success).toBe(false);
    });

    it('rejects invalid UUID', () => {
      const result = interestSelectionSchema.safeParse({
        interest_ids: ['not-a-uuid'],
      });
      expect(result.success).toBe(false);
    });
  });

  describe('connectionSchema', () => {
    it('validates valid connection', () => {
      const result = connectionSchema.safeParse({
        connected_user_id: '123e4567-e89b-12d3-a456-426614174000',
        private_notes: 'Met at conference',
      });
      expect(result.success).toBe(true);
    });

    it('rejects invalid UUID', () => {
      const result = connectionSchema.safeParse({
        connected_user_id: 'invalid',
      });
      expect(result.success).toBe(false);
    });

    it('rejects long private_notes', () => {
      const result = connectionSchema.safeParse({
        connected_user_id: '123e4567-e89b-12d3-a456-426614174000',
        private_notes: 'a'.repeat(1001),
      });
      expect(result.success).toBe(false);
    });
  });

  describe('reportSchema', () => {
    it('validates valid report', () => {
      const result = reportSchema.safeParse({
        reported_user_id: '123e4567-e89b-12d3-a456-426614174000',
        reason: 'harassment',
        description: 'Inappropriate messages',
      });
      expect(result.success).toBe(true);
    });

    it('rejects invalid reason', () => {
      const result = reportSchema.safeParse({
        reported_user_id: '123e4567-e89b-12d3-a456-426614174000',
        reason: 'invalid_reason',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('blockSchema', () => {
    it('validates valid block', () => {
      const result = blockSchema.safeParse({
        blocked_user_id: '123e4567-e89b-12d3-a456-426614174000',
      });
      expect(result.success).toBe(true);
    });
  });

  describe('consentSchema', () => {
    it('validates valid consent', () => {
      const result = consentSchema.safeParse({
        consent_type: 'ai_personalization',
        accepted: true,
        policy_version: '1.0',
      });
      expect(result.success).toBe(true);
    });

    it('rejects invalid consent_type', () => {
      const result = consentSchema.safeParse({
        consent_type: 'invalid',
        accepted: true,
        policy_version: '1.0',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('aiGenerateSchema', () => {
    it('validates valid AI request', () => {
      const result = aiGenerateSchema.safeParse({
        target_user_id: '123e4567-e89b-12d3-a456-426614174000',
        context: 'Met at tech conference',
      });
      expect(result.success).toBe(true);
    });

    it('rejects long context', () => {
      const result = aiGenerateSchema.safeParse({
        target_user_id: '123e4567-e89b-12d3-a456-426614174000',
        context: 'a'.repeat(2001),
      });
      expect(result.success).toBe(false);
    });
  });

  describe('discoveryFiltersSchema', () => {
    it('validates valid filters', () => {
      const result = discoveryFiltersSchema.safeParse({
        interests: ['123e4567-e89b-12d3-a456-426614174000'],
        min_compatibility: 50,
        page: 1,
        page_size: 10,
      });
      expect(result.success).toBe(true);
    });

    it('uses defaults', () => {
      const result = discoveryFiltersSchema.safeParse({});
      expect(result.success).toBe(true);
      expect(result.data?.page).toBe(1);
      expect(result.data?.page_size).toBe(10);
    });

    it('rejects invalid page', () => {
      const result = discoveryFiltersSchema.safeParse({ page: 0 });
      expect(result.success).toBe(false);
    });

    it('rejects invalid page_size', () => {
      const result = discoveryFiltersSchema.safeParse({ page_size: 51 });
      expect(result.success).toBe(false);
    });
  });
});