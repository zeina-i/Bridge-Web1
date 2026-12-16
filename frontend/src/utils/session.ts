export type UserRole = 'student' | 'employer'

export function getSession(): { identifier: string; role: UserRole; ownerId: string; fullName: string } | null {
  const storage = sessionStorage.getItem('bridgeUser') ? sessionStorage : localStorage
  const identifier = storage.getItem('bridgeUser')
  const role = storage.getItem('bridgeRole')
  if (!identifier || (role !== 'student' && role !== 'employer')) return null
  const ownerId = storage.getItem('bridgeOwnerId') || (identifier === 'employer@bridge.com' ? 'bridge-demo-employer' : '')
  const fullName = storage.getItem('bridgeFullName') || identifier
  return { identifier, role, ownerId, fullName }
}

export function accountPath(role: UserRole) {
  return role === 'employer' ? '/dashboard' : '/account'
}

export function loginPath(role: UserRole, next: string) {
  return '/login?' + new URLSearchParams({ role, next })
}
