/** Typing 7-7-8-0 anywhere brings out Ferris with the author credit. */
export const useByMo = () => {
  const egg = useFerrisEgg()
  const sequence = ['Digit7', 'Digit7', 'Digit8', 'Digit0']
  let step = 0

  onMounted(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code === sequence[step]) {
        step++
      } else {
        step = event.code === sequence[0] ? 1 : 0
      }
      if (step === sequence.length) {
        egg.value = true
        step = 0
      }
    }
    document.addEventListener('keydown', onKey)
    onUnmounted(() => document.removeEventListener('keydown', onKey))
  })
}
