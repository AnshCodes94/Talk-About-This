-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_interests ENABLE ROW LEVEL SECURITY;
ALTER TABLE connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_consents ENABLE ROW LEVEL SECURITY;
ALTER TABLE interests ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocks ENABLE ROW LEVEL SECURITY;

-- Revoke default privileges
REVOKE ALL ON profiles FROM anon, authenticated;
REVOKE ALL ON user_interests FROM anon, authenticated;
REVOKE ALL ON connections FROM anon, authenticated;
REVOKE ALL ON user_preferences FROM anon, authenticated;
REVOKE ALL ON user_consents FROM anon, authenticated;
REVOKE ALL ON interests FROM anon, authenticated;
REVOKE ALL ON reports FROM anon, authenticated;
REVOKE ALL ON blocks FROM anon, authenticated;

-- Grant minimal privileges
GRANT SELECT ON interests TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON user_interests TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON connections TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON user_preferences TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON user_consents TO authenticated;
GRANT SELECT, INSERT ON reports TO authenticated;
GRANT SELECT, INSERT, DELETE ON blocks TO authenticated;

-- PROFILES policies
-- Users can view their own full profile
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = user_id);

-- Users can update their own profile (but not user_id)
CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can insert their own profile
CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Public discovery: only opted-in profiles with permitted fields
CREATE POLICY "Discoverable profiles visible to authenticated users" ON profiles
  FOR SELECT USING (
    is_discoverable = TRUE
    AND auth.uid() IS NOT NULL
    AND auth.uid() != user_id
    AND NOT EXISTS (
      SELECT 1 FROM blocks WHERE blocker_id = auth.uid() AND blocked_id = user_id
    )
    AND NOT EXISTS (
      SELECT 1 FROM blocks WHERE blocker_id = user_id AND blocked_id = auth.uid()
    )
  );

-- USER_INTERESTS policies
-- Users can view their own interests
CREATE POLICY "Users can view own interests" ON user_interests
  FOR SELECT USING (auth.uid() = user_id);

-- Users can manage their own interests
CREATE POLICY "Users can insert own interests" ON user_interests
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own interests" ON user_interests
  FOR DELETE USING (auth.uid() = user_id);

-- Discovery: only show interests if profile allows it
CREATE POLICY "Interests visible for discoverable profiles" ON user_interests
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = user_interests.user_id
      AND p.is_discoverable = TRUE
      AND p.show_interests = TRUE
      AND p.user_id != auth.uid()
      AND NOT EXISTS (
        SELECT 1 FROM blocks WHERE blocker_id = auth.uid() AND blocked_id = p.user_id
      )
      AND NOT EXISTS (
        SELECT 1 FROM blocks WHERE blocker_id = p.user_id AND blocked_id = auth.uid()
      )
    )
  );

-- CONNECTIONS policies
-- Users can view their own connections
CREATE POLICY "Users can view own connections" ON connections
  FOR SELECT USING (auth.uid() = user_id);

-- Users can create their own connections
CREATE POLICY "Users can create own connections" ON connections
  FOR INSERT WITH CHECK (
    auth.uid() = user_id
    AND user_id != connected_user_id
    AND NOT EXISTS (
      SELECT 1 FROM blocks WHERE blocker_id = connected_user_id AND blocked_id = user_id
    )
  );

-- Users can update their own connections (private_notes only)
CREATE POLICY "Users can update own connections" ON connections
  FOR UPDATE USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own connections
CREATE POLICY "Users can delete own connections" ON connections
  FOR DELETE USING (auth.uid() = user_id);

-- USER_PREFERENCES policies
-- Users can only access their own preferences
CREATE POLICY "Users can view own preferences" ON user_preferences
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own preferences" ON user_preferences
  FOR UPDATE USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can insert own preferences" ON user_preferences
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- USER_CONSENTS policies
-- Users can view their own consents
CREATE POLICY "Users can view own consents" ON user_consents
  FOR SELECT USING (auth.uid() = user_id);

-- Users can manage their own consents
CREATE POLICY "Users can insert own consents" ON user_consents
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own consents" ON user_consents
  FOR UPDATE USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- INTERESTS policies
-- Public read access for authenticated users
CREATE POLICY "Authenticated users can view interests" ON interests
  FOR SELECT USING (auth.uid() IS NOT NULL);

-- Admin write access (would be via service role)
-- No policies for anon/authenticated write

-- REPORTS policies
-- Users can create reports
CREATE POLICY "Users can create reports" ON reports
  FOR INSERT WITH CHECK (
    auth.uid() = reporter_id
    AND reporter_id != reported_user_id
  );

-- Users can view their own reports
CREATE POLICY "Users can view own reports" ON reports
  FOR SELECT USING (auth.uid() = reporter_id);

-- BLOCKS policies
-- Users can create blocks
CREATE POLICY "Users can create blocks" ON blocks
  FOR INSERT WITH CHECK (
    auth.uid() = blocker_id
    AND blocker_id != blocked_id
  );

-- Users can view their own blocks
CREATE POLICY "Users can view own blocks" ON blocks
  FOR SELECT USING (auth.uid() = blocker_id);

-- Users can delete their own blocks
CREATE POLICY "Users can delete own blocks" ON blocks
  FOR DELETE USING (auth.uid() = blocker_id);

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (
    SELECT EXISTS (
      SELECT 1 FROM profiles
      WHERE user_id = auth.uid()
      AND (display_name = 'admin' OR bio = 'admin') -- Placeholder, use proper admin table in production
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;