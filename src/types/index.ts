export interface DemoRequest {
  name: string
  email: string
  firm_name: string
  message?: string
}

export interface JudgmentUpload {
  filename: string
  content_type: string
  is_scanned: boolean
  extracted_text?: string | null
}

export interface JudgmentAnalysis {
  case_title: string
  parties: string[]
  verdict: string
  relevant_acts: string[]
  summary: string
  action_items: string[]
  confidence_score: number
}

export interface SolutionItem {
  id: string
  title: string
  description: string
  icon: string
}
