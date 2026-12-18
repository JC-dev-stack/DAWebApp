import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { isHolidayScheduleVisible } from '../holidaySchedule'
import { ClockIcon } from './icons'
import linkStyles from './LinkButton.module.css'
import styles from './HolidayHours.module.css'

const POSTER_SRC = '/horario-fiestas-2026.png'
const POSTER_ALT =
    'Horario de fiestas: 22, 23 y 24 de diciembre: horario regular 8:00 am a 7:30 pm; 25 y 26 de diciembre: cerrado; 27, 29 y 31 de diciembre: 7:00 am a 3:00 pm; 28 y 30 de diciembre: 8:00 am a 7:30 pm; 1 al 8 de enero: vacaciones; desde el 9 de enero: horario regular.'

export default function HolidayHours() {
    const [visible] = useState(() => isHolidayScheduleVisible())
    const [open, setOpen] = useState(false)
    const triggerRef = useRef<HTMLButtonElement>(null)
    const dialogRef = useRef<HTMLDivElement>(null)
    const closeRef = useRef<HTMLButtonElement>(null)
    const dialogId = useId()

    useEffect(() => {
        if (!open) return

        const previouslyFocused = document.activeElement instanceof HTMLElement
            ? document.activeElement
            : triggerRef.current

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault()
                setOpen(false)
                return
            }

            if (event.key !== 'Tab') return

            const dialog = dialogRef.current
            if (!dialog) return

            const focusable = dialog.querySelectorAll<HTMLElement>(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
            )
            if (focusable.length === 0) return

            const first = focusable[0]
            const last = focusable[focusable.length - 1]
            const active = document.activeElement

            if (event.shiftKey && active === first) {
                event.preventDefault()
                last.focus()
            } else if (!event.shiftKey && active === last) {
                event.preventDefault()
                first.focus()
            }
        }

        document.addEventListener('keydown', onKeyDown)
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        closeRef.current?.focus()

        return () => {
            document.removeEventListener('keydown', onKeyDown)
            document.body.style.overflow = previousOverflow
            previouslyFocused?.focus()
        }
    }, [open])

    if (!visible) return null

    return (
        <footer className={styles.footer}>
            <button
                ref={triggerRef}
                type="button"
                className={`${linkStyles.button} ${linkStyles.primary} ${styles.trigger}`}
                aria-label="Ver horario de fiestas"
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls={dialogId}
                onClick={() => setOpen(true)}
            >
                <ClockIcon className={linkStyles.icon} />
                <div className={linkStyles.content}>
                    <span className={linkStyles.label}>Ver horario de fiestas</span>
                </div>
            </button>
            {open && createPortal(
                <div className={styles.backdrop} onClick={() => setOpen(false)}>
                    <div
                        ref={dialogRef}
                        id={dialogId}
                        className={styles.dialog}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Horario de fiestas"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            ref={closeRef}
                            type="button"
                            className={styles.close}
                            aria-label="Cerrar"
                            onClick={() => setOpen(false)}
                        >
                            ×
                        </button>
                        <img
                            src={POSTER_SRC}
                            alt={POSTER_ALT}
                            className={styles.image}
                        />
                    </div>
                </div>,
                document.body,
            )}
        </footer>
    )
}
