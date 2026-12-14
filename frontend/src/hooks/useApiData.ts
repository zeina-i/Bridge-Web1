import { useEffect, useState } from 'react'
import { getDataFromServer } from '../api/api'

export function useApiData<T>(url: string) {
  const [data, setData] = useState<T | null>()

  useEffect(() => {
    const request = new AbortController()

    async function loadData() {
      const result = await getDataFromServer<T>(url, request.signal).catch(() => null)
      if (!request.signal.aborted) setData(result)
    }

    void loadData()
    return () => request.abort()
  }, [url])

  return data
}
