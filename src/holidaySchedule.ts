const LIMA_TIME_ZONE = 'America/Lima'

/** Hidden from this local Lima timestamp onward (America/Lima is UTC−5 year-round). */
const HOLIDAY_HOURS_HIDE_AT = '2027-01-09T00:00:00'

function limaTimestamp(now: Date): string {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: LIMA_TIME_ZONE,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
    }).formatToParts(now)

    const pick = (type: Intl.DateTimeFormatPartTypes) => {
        const value = parts.find((part) => part.type === type)?.value ?? '00'
        return type === 'year' ? value : value.padStart(2, '0')
    }

    // Some engines report midnight as hour 24.
    const hour = pick('hour') === '24' ? '00' : pick('hour')

    return `${pick('year')}-${pick('month')}-${pick('day')}T${hour}:${pick('minute')}:${pick('second')}`
}

/** Holiday hours stay up through 8 Jan 2027 and hide at 9 Jan 2027 00:00 in Lima. */
export function isHolidayScheduleVisible(now: Date = new Date()): boolean {
    return limaTimestamp(now) < HOLIDAY_HOURS_HIDE_AT
}
