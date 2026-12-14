import { useEffect, useState } from "react"

const useFetch = <T>(url: string | null) => {
    const [data, setData] = useState<T | null>(null)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!url) return
        const request = new AbortController()

        const load = async () => {
            try {
                const response = await fetch(url, { signal: request.signal, cache: 'no-store' })
                if (!response.ok) throw new Error('تعذر تحميل البيانات')
                const result = await response.json()
                if (!request.signal.aborted) {
                    setData(result)
                    setError('')
                }
            } catch {
                if (!request.signal.aborted) setError('تعذّر تحميل البيانات. حاول مرة أخرى.')
            }
        }

        void load()
        return () => request.abort()
    }, [url])

    return { data, setData, error }
}

export default useFetch
