const PROFILE_API_URL = 'https://6b1fc6501cafc5cf6f041fa1.mockapi.io/profile'

// The project currently uses one demo profile shared by the account and CV pages.
export const CURRENT_PROFILE_URL = `${PROFILE_API_URL}/1`

export async function getCurrentProfile<T>(): Promise<T> {
  const response = await fetch(CURRENT_PROFILE_URL, { cache: 'no-store' })
  if (!response.ok) throw new Error('تعذّر تحميل الملف الشخصي')
  return response.json()
}

export type CvProfile = {
  name?: string
  role?: string
  city?: string
  bio?: string
  experience?: string
  skills?: string | string[]
  languages?: string[]
  education?: { degree: string }[]
  certificates?: { name: string }[]
  projects?: { title: string; category?: string }[]
  github?: string
  linkedin?: string
}

export function profileCvText(profile: CvProfile) {
  return [
    profile.name, profile.role, profile.city, profile.bio, profile.experience,
    Array.isArray(profile.skills) ? profile.skills.join(', ') : profile.skills,
    profile.languages?.join(', '),
    profile.education?.map(item => item.degree).join('\n'),
    profile.certificates?.map(item => item.name).join('\n'),
    profile.projects?.map(item => `${item.title} ${item.category ?? ''}`).join('\n'),
    profile.github, profile.linkedin,
  ].filter(Boolean).join('\n')
}

export async function getCvText() {
  const profile = await getCurrentProfile<CvProfile>()
  const text = profileCvText(profile)
  if (!text.trim()) throw new Error('بيانات السيرة الذاتية فارغة')
  localStorage.setItem('cvText', text)
  return text
}
