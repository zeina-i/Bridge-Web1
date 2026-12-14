import { useEffect } from 'react'
import useFetch from './useFetch'
import { CURRENT_PROFILE_URL, profileCvText, type CvProfile } from '../api/profileApi'

const useCvText = () => {
  const { data } = useFetch<CvProfile>(CURRENT_PROFILE_URL)
  const cvText = data ? profileCvText(data) : null

  useEffect(() => {
    if (cvText) localStorage.setItem('cvText', cvText)
  }, [cvText])

  return cvText
}

export default useCvText
