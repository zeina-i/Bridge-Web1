import { useEffect, useState } from 'react'
import { getDataFromServer } from '../api/api'

export function useApiRequest<T>(url: string) {
  const [data, setData] = useState<T | null>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadData() {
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
    return () => controller.abort()
  }, [url])

  return { data, loading, error, setData }
}

export function useApiData<T>(url: string) {
  return useApiRequest<T>(url).data
}
