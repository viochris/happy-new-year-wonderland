export interface NewYearTarget {
  year: number
  targetDate: Date
  isNewYearDay: boolean
}

export interface CountdownParts {
  days: number
  hours: number
  minutes: number
  seconds: number
  isMidnight: boolean
}

/**
 * Computes the upcoming January 1 midnight target in local time.
 * If today is January 1, marks isNewYearDay true while targeting the current New Year celebration.
 */
export function getUpcomingNewYearTarget(now: Date = new Date()): NewYearTarget {
  const currentYear = now.getFullYear()
  const isJanFirst = now.getMonth() === 0 && now.getDate() === 1

  if (isJanFirst) {
    return {
      year: currentYear,
      targetDate: new Date(currentYear, 0, 1, 0, 0, 0, 0),
      isNewYearDay: true,
    }
  }

  const upcomingYear = currentYear + 1
  return {
    year: upcomingYear,
    targetDate: new Date(upcomingYear, 0, 1, 0, 0, 0, 0),
    isNewYearDay: false,
  }
}

export function getCountdownParts(now: Date, targetDate: Date): CountdownParts {
  const diffMs = targetDate.getTime() - now.getTime()
  if (diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isMidnight: true,
    }
  }

  const totalSeconds = Math.floor(diffMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    days,
    hours,
    minutes,
    seconds,
    isMidnight: false,
  }
}

export function padTwo(value: number): string {
  return String(Math.max(0, value)).padStart(2, '0')
}
