// Garde chaque grand titre dans sa boîte : on réduit la taille plutôt que de couper un mot.
export function fitTitles() {
  document.querySelectorAll('.fit').forEach((title) => {
    title.style.fontSize = ''
    const room = title.clientWidth
    if (!room) return
    const widest = Math.max(...[...title.children].map((line) => line.offsetWidth))
    if (widest > room) title.style.fontSize = `${((parseFloat(getComputedStyle(title).fontSize) * room) / widest) * 0.98}px`
  })
}
