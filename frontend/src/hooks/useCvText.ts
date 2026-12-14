import { useEffect } from "react"
import useFetch from "./useFetch"

const PROFILE_API_URL = "https://6b1fc6501cafc5cf6f041fa1.mockapi.io/profile"

type Profile = {
    name: string
    role: string
    city: string
    bio: string
    skills: string[]
    experience: string
    projects: { title: string, category: string }[]
    education: { degree: string }[]
    certificates: { name: string }[]
    languages: string[]
    github: string
    linkedin: string
}

const useCvText = () => {
    const { data } = useFetch<Profile[]>(PROFILE_API_URL)
    const p = data?.[0]

    const cvText = p
        ? [
            `Name: ${p.name}`,
            `Role: ${p.role}`,
            `City: ${p.city}`,
            `Summary: ${p.bio}`,
            `Skills: ${p.skills?.join(", ")}`,
            `Experience: ${p.experience}`,
            `Projects: ${p.projects?.map(x => `${x.title} (${x.category})`).join("; ")}`,
            `Education: ${p.education?.map(x => x.degree).join("; ")}`,
            `Certificates: ${p.certificates?.map(x => x.name).join("; ")}`,
            `Languages: ${p.languages?.join(", ")}`,
            `GitHub: ${p.github}`,
            `LinkedIn: ${p.linkedin}`
        ].join("\n")
        : null

    useEffect(() => {
        if (cvText) localStorage.setItem("cvText", cvText)
    }, [cvText])

    return cvText
}

export default useCvText