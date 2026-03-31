-- proposals 테이블
CREATE TABLE proposals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_url text NOT NULL,
  scraped_content text,
  prompt_used text,
  generated_proposal text NOT NULL,
  title text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- prompt_templates 테이블
CREATE TABLE prompt_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  template text NOT NULL,
  updated_at timestamptz DEFAULT now()
);

-- RLS 활성화 (인증 없이 모든 접근 허용)
ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all access" ON proposals FOR ALL USING (true) WITH CHECK (true);

ALTER TABLE prompt_templates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all access" ON prompt_templates FOR ALL USING (true) WITH CHECK (true);

-- 기본 프롬프트 템플릿 시드 데이터
INSERT INTO prompt_templates (name, template) VALUES (
  'default',
  'You are a professional proposal writer. Based on the following website content, generate a comprehensive business proposal document in markdown format.

The proposal should include:
1. Executive Summary
2. Understanding of the Client/Organization
3. Proposed Solution / Scope of Work
4. Key Benefits
5. Timeline (estimated)
6. Next Steps

Website content:
{{content}}

Generate a polished, professional proposal in Korean.'
);
