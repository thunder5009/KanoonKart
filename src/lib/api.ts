import type { DemoRequest, JudgmentAnalysis, JudgmentUpload, SolutionItem } from '../types'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }

  return response.json() as Promise<T>
}

export function fetchSolutions() {
  return request<SolutionItem[]>('/api/solutions')
}

export function submitDemoRequest(payload: DemoRequest) {
  return request<{ status: string }>('/api/contact/demo', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function uploadJudgment(file: File) {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/api/judgment/upload`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.status}`)
  }

  return response.json() as Promise<{ upload: JudgmentUpload; analysis: JudgmentAnalysis }>
}

export function checkHealth() {
  return request<{ status: string }>('/api/health')
}
