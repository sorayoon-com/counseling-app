-- 1. Clients (내담자) 테이블 생성
CREATE TABLE public.clients (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Counseling Logs (상담 일지) 테이블 생성
CREATE TABLE public.counseling_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    client_id UUID REFERENCES public.clients(id) ON DELETE CASCADE NOT NULL,
    date DATE NOT NULL,
    topic TEXT NOT NULL,
    details TEXT,
    next_steps TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Row Level Security (RLS) 정책 설정 (보안)
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.counseling_logs ENABLE ROW LEVEL SECURITY;

-- 사용자는 자신이 생성한(user_id가 일치하는) 데이터만 CRUD 가능
CREATE POLICY "Users can manage their own clients" 
ON public.clients FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own logs" 
ON public.counseling_logs FOR ALL USING (auth.uid() = user_id);
