-- Seed interests catalogue
INSERT INTO interests (name, category, description) VALUES
  -- Technology
  ('Artificial Intelligence', 'Technology', 'Machine learning, neural networks, AI applications'),
  ('Web Development', 'Technology', 'Frontend, backend, full-stack development'),
  ('Mobile Development', 'Technology', 'iOS, Android, cross-platform apps'),
  ('Cybersecurity', 'Technology', 'Security research, ethical hacking, privacy'),
  ('Data Science', 'Technology', 'Analytics, visualization, statistics'),
  ('DevOps', 'Technology', 'CI/CD, infrastructure, cloud platforms'),
  ('Blockchain', 'Technology', 'Cryptocurrency, smart contracts, Web3'),
  ('IoT', 'Technology', 'Connected devices, embedded systems'),

  -- Creative Arts
  ('Digital Art', 'Creative Arts', 'Illustration, 3D modeling, animation'),
  ('Photography', 'Creative Arts', 'Composition, editing, gear'),
  ('Music Production', 'Creative Arts', 'DAWs, synthesis, audio engineering'),
  ('Writing', 'Creative Arts', 'Fiction, non-fiction, poetry, blogging'),
  ('Video Creation', 'Creative Arts', 'Filmmaking, editing, content creation'),
  ('Graphic Design', 'Creative Arts', 'Branding, UI/UX, typography'),
  ('Crafts', 'Creative Arts', 'Woodworking, ceramics, DIY projects'),

  -- Science & Learning
  ('Physics', 'Science & Learning', 'Quantum mechanics, relativity, cosmology'),
  ('Biology', 'Science & Learning', 'Genetics, ecology, neuroscience'),
  ('Chemistry', 'Science & Learning', 'Organic, inorganic, materials science'),
  ('Mathematics', 'Science & Learning', 'Pure math, applied math, logic'),
  ('Psychology', 'Science & Learning', 'Cognitive, behavioral, social psychology'),
  ('Philosophy', 'Science & Learning', 'Ethics, metaphysics, epistemology'),
  ('History', 'Science & Learning', 'Ancient, modern, cultural history'),
  ('Languages', 'Science & Learning', 'Language learning, linguistics, polyglot'),

  -- Health & Wellness
  ('Fitness', 'Health & Wellness', 'Strength training, cardio, sports'),
  ('Nutrition', 'Health & Wellness', 'Diet, meal planning, supplements'),
  ('Mental Health', 'Health & Wellness', 'Mindfulness, therapy, meditation'),
  ('Yoga', 'Health & Wellness', 'Asana, pranayama, philosophy'),
  ('Outdoor Activities', 'Health & Wellness', 'Hiking, camping, rock climbing'),

  -- Lifestyle
  ('Cooking', 'Lifestyle', 'Recipes, techniques, cuisines'),
  ('Travel', 'Lifestyle', 'Destinations, planning, budget travel'),
  ('Gaming', 'Lifestyle', 'Video games, board games, TTRPGs'),
  ('Reading', 'Lifestyle', 'Fiction, non-fiction, book clubs'),
  ('Personal Finance', 'Lifestyle', 'Investing, budgeting, FIRE'),
  ('Productivity', 'Lifestyle', 'Time management, systems, tools'),

  -- Social Impact
  ('Volunteering', 'Social Impact', 'Community service, non-profits'),
  ('Activism', 'Social Impact', 'Advocacy, organizing, policy'),
  ('Sustainability', 'Social Impact', 'Climate, zero waste, renewable energy'),
  ('Education', 'Social Impact', 'Teaching, mentoring, curriculum design'),
  ('Animal Welfare', 'Social Impact', 'Rescue, advocacy, veterinary');

-- Create a function to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id)
  VALUES (NEW.id);

  INSERT INTO public.user_preferences (user_id)
  VALUES (NEW.id);

  INSERT INTO public.user_consents (user_id, consent_type, policy_version, accepted, accepted_at)
  VALUES
    (NEW.id, 'privacy', '1.0', TRUE, NOW()),
    (NEW.id, 'terms', '1.0', TRUE, NOW()),
    (NEW.id, 'ai_personalization', '1.0', FALSE, NULL),
    (NEW.id, 'analytics', '1.0', FALSE, NULL);

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();