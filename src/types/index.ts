export interface Proposal {
  id: string;
  source_url: string;
  scraped_content: string;
  prompt_used: string;
  generated_proposal: string;
  title: string;
  created_at: string;
}

export interface PromptTemplate {
  id: string;
  name: string;
  template: string;
  updated_at: string;
}

export interface ScrapeResult {
  content: string;
  title: string;
}

export interface GenerateResult {
  proposal: string;
}
