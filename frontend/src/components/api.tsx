const API_URL = 'https://6b0d6587895470b8a1602a6c.mockapi.io/api/v1'

export const JOBS_API_URL = `${API_URL}/jobs`
export const WORKERS_API_URL = `${API_URL}/workers`

export async function getDataFromServer(url: string) {
  const response = await fetch(url, { method: 'GET', cache: 'no-store' })
  if (!response.ok) return null
  const data = await response.json()
  return data
}
