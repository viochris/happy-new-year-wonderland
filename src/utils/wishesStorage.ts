export interface UserWish {
  id: string
  author: string
  text: string
  createdAt: string
}

const STORAGE_KEY = 'hny_wonderland_wishes_v1'
const MAX_STORED_WISHES = 24

function isUserWish(value: unknown): value is UserWish {
  if (typeof value !== 'object' || value === null) return false
  const record = value as Record<string, unknown>
  return (
    typeof record['id'] === 'string' &&
    typeof record['author'] === 'string' &&
    typeof record['text'] === 'string' &&
    typeof record['createdAt'] === 'string' &&
    record['text'].trim().length > 0
  )
}

export function loadUserWishes(): UserWish[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isUserWish).slice(0, MAX_STORED_WISHES)
  } catch {
    return []
  }
}

export function saveUserWishes(wishes: readonly UserWish[]): void {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(wishes.slice(0, MAX_STORED_WISHES)),
    )
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function clearUserWishes(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage removal errors gracefully
  }
}
