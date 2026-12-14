import { useEffect, useState } from 'react'
import { getDataFromServer } from '../api/api'

export function useApiRequest<T>(url: string, refreshOnFocus = false) {
  const [data, setData] = useState<T | null>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let request: AbortController | undefined

    async function loadData() {
      request?.abort()
      const controller = new AbortController()
      request = controller
      setLoading(true)
      setError(false)
      setData(undefined)
      const result = await getDataFromServer<T>(url, controller.signal).catch(() => null)
      if (controller.signal.aborted) return
      setData(result)
      setError(result === null)
      setLoading(false)
    }

    void loadData()
    if (refreshOnFocus) window.addEventListener('focus', loadData)
    return () => {
      request?.abort()
      window.removeEventListener('focus', loadData)
    }
  }, [url, refreshOnFocus])

  return { data, loading, error, setData }
}

export function useApiData<T>(url: string) {
  return useApiRequest<T>(url).data
}
