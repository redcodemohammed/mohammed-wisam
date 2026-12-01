/** The page's sections, in order: drives the nav, the sidebar and the jump palette. */
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'notes', label: 'Notes' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
] as const

export type SectionId = typeof sections[number]['id']

/** Open state of the "jump to a section" palette. */
export const useJumpOpen = () => useState('jump-open', () => false)

/** Whether Ferris is showing the 7-7-8-0 easter egg. */
export const useFerrisEgg = () => useState('ferris-egg', () => false)

/** Copy the contact email and briefly flag it as copied. */
export const useCopyEmail = () => {
  const copied = useState('email-copied', () => false)
  let timer: ReturnType<typeof setTimeout> | undefined
  const copy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      return
    }
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 2400)
  }
  return { copied, copy }
}
