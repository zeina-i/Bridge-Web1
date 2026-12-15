import { getSession } from './session'

export function getCvStorageKey() {
  const user = getSession()
  if (user?.role !== 'student') return null
  const account = user.ownerId ? `id:${user.ownerId}` : `email:${user.identifier}`
  return `bridge_web1_cv_data_v1:${account}`
}
