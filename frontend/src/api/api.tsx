const API_URL = 'https://6b0d6587895470b8a1602a6c.mockapi.io/api/v1'
const CONTACT_API_URL = 'https://6b19be8e9db001fe3a88ac5c.mockapi.io/api/v1'
export const EMPLOYER_API_URL = 'https://6b1d62cb7373e3cd83ed1ac6.mockapi.io'

export const JOBS_API_URL = `${EMPLOYER_API_URL}/jobs`
export const APPLICANTS_API_URL = `${EMPLOYER_API_URL}/applicants`
export const WORKERS_API_URL = `${API_URL}/workers`
export const CONTACT_INFO_API_URL = `${CONTACT_API_URL}/contactInfo`

export type ApiList<T> = T[] | { value?: T[] }

export function getRecords<T>(data: ApiList<T> | null | undefined): T[] {
  if (Array.isArray(data)) return data
  return Array.isArray(data?.value) ? data.value : []
}

export async function getDataFromServer<T>(url: string, signal?: AbortSignal): Promise<T | null> {
  const response = await fetch(url, { method: 'GET', cache: 'no-store', signal })
  if (!response.ok) return null
  const data = await response.json()
  return data
}

export async function postListing(url: string, record: Record<string, string | number | string[] | null>) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),
  })
  return response.ok ? response.json() : null
}
