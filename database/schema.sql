-- IT 부캐 찾기 MBTI 테스트 - Supabase 스키마
-- Supabase 대시보드 > SQL Editor 에서 실행하세요.

create table if not exists public.mbti_results (
  id uuid primary key default gen_random_uuid(),
  mbti_type text not null check (char_length(mbti_type) = 4),
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 실시간 참여자 수 집계를 위해 누구나 행을 추가/조회할 수 있도록 RLS 설정
alter table public.mbti_results enable row level security;

drop policy if exists "Allow public insert" on public.mbti_results;
create policy "Allow public insert"
  on public.mbti_results
  for insert
  to anon
  with check (true);

drop policy if exists "Allow public read" on public.mbti_results;
create policy "Allow public read"
  on public.mbti_results
  for select
  to anon
  using (true);

-- 메인 화면의 실시간 카운팅 배너를 위해 Realtime 발행에 테이블 추가 (재실행해도 안전하도록 존재 여부 확인)
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'mbti_results'
  ) then
    alter publication supabase_realtime add table public.mbti_results;
  end if;
end $$;
