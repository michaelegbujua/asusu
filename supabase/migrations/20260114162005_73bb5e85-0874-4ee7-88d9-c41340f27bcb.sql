-- =============================================
-- ASUSU APP DATABASE SCHEMA
-- =============================================

-- 1. Create enum for user roles
CREATE TYPE public.app_role AS ENUM ('user', 'moderator', 'admin', 'superadmin');

-- 2. Create enum for learning goals
CREATE TYPE public.learning_goal AS ENUM ('casual', 'regular', 'serious', 'intense');

-- 3. Create enum for difficulty levels
CREATE TYPE public.difficulty_level AS ENUM ('beginner', 'elementary', 'intermediate', 'advanced');

-- =============================================
-- USER PROFILES TABLE
-- =============================================
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    email TEXT,
    display_name TEXT,
    avatar_url TEXT,
    country_of_origin TEXT,
    diaspora_country TEXT,
    learning_goal learning_goal DEFAULT 'regular',
    daily_xp_goal INTEGER DEFAULT 30,
    placement_score INTEGER DEFAULT 0,
    onboarding_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
ON public.profiles FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile"
ON public.profiles FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- =============================================
-- USER ROLES TABLE (Separate for security)
-- =============================================
CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL DEFAULT 'user',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- =============================================
-- SECURITY DEFINER FUNCTION FOR ROLE CHECKING
-- =============================================
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.user_roles
        WHERE user_id = _user_id
          AND role = _role
    )
$$;

-- Function to check if user is admin or superadmin
CREATE OR REPLACE FUNCTION public.is_admin(_user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.user_roles
        WHERE user_id = _user_id
          AND role IN ('admin', 'superadmin')
    )
$$;

-- User roles policies
CREATE POLICY "Users can view their own roles"
ON public.user_roles FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all roles"
ON public.user_roles FOR SELECT
USING (public.is_admin(auth.uid()));

CREATE POLICY "Only superadmins can manage roles"
ON public.user_roles FOR ALL
USING (public.has_role(auth.uid(), 'superadmin'));

-- =============================================
-- LANGUAGES TABLE
-- =============================================
CREATE TABLE public.languages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    native_name TEXT NOT NULL,
    region TEXT NOT NULL,
    country TEXT NOT NULL,
    speakers TEXT,
    flag TEXT,
    difficulty difficulty_level DEFAULT 'intermediate',
    tribes TEXT[] DEFAULT '{}',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable RLS on languages
ALTER TABLE public.languages ENABLE ROW LEVEL SECURITY;

-- Languages are publicly readable
CREATE POLICY "Languages are viewable by everyone"
ON public.languages FOR SELECT
USING (true);

-- Only admins can manage languages
CREATE POLICY "Admins can manage languages"
ON public.languages FOR ALL
USING (public.is_admin(auth.uid()));

-- =============================================
-- USER LANGUAGES (Languages user is learning)
-- =============================================
CREATE TABLE public.user_languages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    language_id UUID REFERENCES public.languages(id) ON DELETE CASCADE NOT NULL,
    current_level difficulty_level DEFAULT 'beginner',
    xp_earned INTEGER DEFAULT 0,
    lessons_completed INTEGER DEFAULT 0,
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    UNIQUE (user_id, language_id)
);

-- Enable RLS
ALTER TABLE public.user_languages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own languages"
ON public.user_languages FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own languages"
ON public.user_languages FOR ALL
USING (auth.uid() = user_id);

-- =============================================
-- LESSONS TABLE
-- =============================================
CREATE TABLE public.lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    language_id UUID REFERENCES public.languages(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    difficulty difficulty_level DEFAULT 'beginner',
    order_index INTEGER DEFAULT 0,
    xp_reward INTEGER DEFAULT 10,
    estimated_minutes INTEGER DEFAULT 5,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;

-- Published lessons are viewable by everyone
CREATE POLICY "Published lessons are viewable"
ON public.lessons FOR SELECT
USING (is_published = true);

-- Admins can manage all lessons
CREATE POLICY "Admins can manage lessons"
ON public.lessons FOR ALL
USING (public.is_admin(auth.uid()));

-- =============================================
-- USER PROGRESS TABLE
-- =============================================
CREATE TABLE public.user_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE NOT NULL,
    completed BOOLEAN DEFAULT FALSE,
    score INTEGER DEFAULT 0,
    hearts_remaining INTEGER DEFAULT 5,
    xp_earned INTEGER DEFAULT 0,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    UNIQUE (user_id, lesson_id)
);

-- Enable RLS
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own progress"
ON public.user_progress FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own progress"
ON public.user_progress FOR ALL
USING (auth.uid() = user_id);

-- =============================================
-- USER STREAKS TABLE
-- =============================================
CREATE TABLE public.user_streaks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    current_streak INTEGER DEFAULT 0,
    longest_streak INTEGER DEFAULT 0,
    total_xp INTEGER DEFAULT 0,
    total_lessons INTEGER DEFAULT 0,
    last_activity_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.user_streaks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own streaks"
ON public.user_streaks FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own streaks"
ON public.user_streaks FOR ALL
USING (auth.uid() = user_id);

-- =============================================
-- CULTURE CONTENT TABLE
-- =============================================
CREATE TABLE public.culture_content (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    language_id UUID REFERENCES public.languages(id) ON DELETE CASCADE NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('folklore', 'proverb', 'history', 'festival')),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    audio_url TEXT,
    image_url TEXT,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable RLS
ALTER TABLE public.culture_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published content is viewable"
ON public.culture_content FOR SELECT
USING (is_published = true);

CREATE POLICY "Admins can manage content"
ON public.culture_content FOR ALL
USING (public.is_admin(auth.uid()));

-- =============================================
-- TRIGGER: Auto-create profile on signup
-- =============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    -- Create profile
    INSERT INTO public.profiles (user_id, email, display_name)
    VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)));
    
    -- Create default user role
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'user');
    
    -- Create streaks record
    INSERT INTO public.user_streaks (user_id)
    VALUES (NEW.id);
    
    RETURN NEW;
END;
$$;

-- Trigger on auth.users
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =============================================
-- TRIGGER: Update updated_at timestamp
-- =============================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

-- Apply to tables
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_user_languages_updated_at
    BEFORE UPDATE ON public.user_languages
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_lessons_updated_at
    BEFORE UPDATE ON public.lessons
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_user_progress_updated_at
    BEFORE UPDATE ON public.user_progress
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_user_streaks_updated_at
    BEFORE UPDATE ON public.user_streaks
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_culture_content_updated_at
    BEFORE UPDATE ON public.culture_content
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- =============================================
-- SEED: Initial Languages
-- =============================================
INSERT INTO public.languages (name, native_name, region, country, speakers, flag, difficulty, tribes) VALUES
('Yoruba', 'Èdè Yorùbá', 'West Africa', 'Nigeria, Benin', '45M+', '🇳🇬', 'intermediate', ARRAY['Oyo', 'Ijebu', 'Egba', 'Ekiti']),
('Swahili', 'Kiswahili', 'East Africa', 'Kenya, Tanzania', '100M+', '🇰🇪', 'beginner', ARRAY['Swahili', 'Coastal Bantu']),
('Zulu', 'isiZulu', 'Southern Africa', 'South Africa', '12M+', '🇿🇦', 'intermediate', ARRAY['Zulu', 'Ndebele', 'Xhosa']),
('Amharic', 'አማርኛ', 'East Africa', 'Ethiopia', '32M+', '🇪🇹', 'advanced', ARRAY['Amhara', 'Tigray']),
('Hausa', 'Harshen Hausa', 'West Africa', 'Nigeria, Niger', '75M+', '🇳🇬', 'intermediate', ARRAY['Hausa', 'Fulani']),
('Igbo', 'Asụsụ Igbo', 'West Africa', 'Nigeria', '30M+', '🇳🇬', 'intermediate', ARRAY['Igbo', 'Anioma']),
('Twi', 'Twi', 'West Africa', 'Ghana', '9M+', '🇬🇭', 'beginner', ARRAY['Ashanti', 'Fante', 'Akuapem']),
('Wolof', 'Wolof', 'West Africa', 'Senegal, Gambia', '10M+', '🇸🇳', 'intermediate', ARRAY['Wolof', 'Serer']),
('Shona', 'chiShona', 'Southern Africa', 'Zimbabwe', '15M+', '🇿🇼', 'intermediate', ARRAY['Shona', 'Karanga', 'Zezuru']);

-- =============================================
-- ADMINS VIEW (for admin panel)
-- =============================================
CREATE POLICY "Admins can view all profiles"
ON public.profiles FOR SELECT
USING (public.is_admin(auth.uid()));