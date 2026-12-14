import { useEffect, useState } from "react"

const useFetch = <T>(url: string | null) => {
    const [data, setData] = useState<T | null>(null)

    useEffect(() => {
        if (!url) return

        const load = async () => {
            const response = await fetch(url)
            if (!response.ok) {
                alert("تعذر تحميل البيانات")
                return
            }
            setData(await response.json())
        }

        load()
    }, [url])

    return { data, setData }
}

export default useFetch