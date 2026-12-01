-- pgTAP tests for RLS policies
-- Run with: pg_prove --ext=.sql supabase/tests

BEGIN;

-- Test setup: create test users
SELECT plan(42);

-- Create test users
DO $$
DECLARE
  test_user_1 UUID := gen_random_uuid();
  test_user_2 UUID := gen_random_uuid();
  test_user_3 UUID := gen_random_uuid();
BEGIN
  -- Insert into auth.users (simulated)
  INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at)
  VALUES
    (test_user_1, 'user1@test.com', 'hash', NOW(), NOW(), NOW()),
    (test_user_2, 'user2@test.com', 'hash', NOW(), NOW(), NOW()),
    (test_user_3, 'user3@test.com', 'hash', NOW(), NOW(), NOW())
  ON CONFLICT (id) DO NOTHING;

  -- Profiles will be auto-created by trigger
  PERFORM pg_sleep(0.1);
END $$;

-- Test 1: Users can view own profile
SELECT has_policy('profiles', 'Users can view own profile');
SELECT policy_cmd('profiles', 'Users can view own profile') = '{SELECT}';
SELECT policy_using('profiles', 'Users can view own profile') = 'auth.uid() = user_id';

-- Test 2: Users can update own profile
SELECT has_policy('profiles', 'Users can update own profile');
SELECT policy_cmd('profiles', 'Users can update own profile') = '{UPDATE}';
SELECT policy_using('profiles', 'Users can update own profile') = 'auth.uid() = user_id';
SELECT policy_with_check('profiles', 'Users can update own profile') = 'auth.uid() = user_id';

-- Test 3: Users can insert own profile
SELECT has_policy('profiles', 'Users can insert own profile');
SELECT policy_cmd('profiles', 'Users can insert own profile') = '{INSERT}';
SELECT policy_with_check('profiles', 'Users can insert own profile') = 'auth.uid() = user_id';

-- Test 4: Discoverable profiles visible to authenticated users
SELECT has_policy('profiles', 'Discoverable profiles visible to authenticated users');
SELECT policy_cmd('profiles', 'Discoverable profiles visible to authenticated users') = '{SELECT}';

-- Test 5: User interests - own access
SELECT has_policy('user_interests', 'Users can view own interests');
SELECT has_policy('user_interests', 'Users can insert own interests');
SELECT has_policy('user_interests', 'Users can delete own interests');

-- Test 6: User interests - discovery access
SELECT has_policy('user_interests', 'Interests visible for discoverable profiles');

-- Test 7: Connections - own access
SELECT has_policy('connections', 'Users can view own connections');
SELECT has_policy('connections', 'Users can create own connections');
SELECT has_policy('connections', 'Users can update own connections');
SELECT has_policy('connections', 'Users can delete own connections');

-- Test 8: User preferences - own access only
SELECT has_policy('user_preferences', 'Users can view own preferences');
SELECT has_policy('user_preferences', 'Users can update own preferences');
SELECT has_policy('user_preferences', 'Users can insert own preferences');

-- Test 9: User consents - own access
SELECT has_policy('user_consents', 'Users can view own consents');
SELECT has_policy('user_consents', 'Users can insert own consents');
SELECT has_policy('user_consents', 'Users can update own consents');

-- Test 10: Interests - public read for authenticated
SELECT has_policy('interests', 'Authenticated users can view interests');

-- Test 11: Reports
SELECT has_policy('reports', 'Users can create reports');
SELECT has_policy('reports', 'Users can view own reports');

-- Test 12: Blocks
SELECT has_policy('blocks', 'Users can create blocks');
SELECT has_policy('blocks', 'Users can view own blocks');
SELECT has_policy('blocks', 'Users can delete own blocks');

-- Test 13: RLS enabled on all tables
SELECT has_row_level_security('profiles');
SELECT has_row_level_security('user_interests');
SELECT has_row_level_security('connections');
SELECT has_row_level_security('user_preferences');
SELECT has_row_level_security('user_consents');
SELECT has_row_level_security('interests');
SELECT has_row_level_security('reports');
SELECT has_row_level_security('blocks');

-- Test 14: Default privileges revoked
SELECT NOT has_table_privilege('anon', 'profiles', 'SELECT') AS anon_no_profiles_select;
SELECT NOT has_table_privilege('authenticated', 'profiles', 'SELECT') AS authenticated_no_default_profiles_select;

-- Test 15: Minimal grants
SELECT has_table_privilege('authenticated', 'interests', 'SELECT') AS auth_can_read_interests;
SELECT has_table_privilege('authenticated', 'profiles', 'INSERT') AS auth_can_insert_profiles;

SELECT * FROM finish();
ROLLBACK;