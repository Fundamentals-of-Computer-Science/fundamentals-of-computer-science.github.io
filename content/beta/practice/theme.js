const root = document.documentElement
const preference = matchMedia("(prefers-color-scheme: light)")

function savedTheme() {
  try {
    const value = localStorage.getItem("funcs.theme") ?? localStorage.getItem("theme")
    if (value === "light" || value === "dark") return value
  } catch {}
  return preference.matches ? "light" : "dark"
}

root.dataset.theme = savedTheme()
preference.addEventListener("change", () => {
  root.dataset.theme = savedTheme()
})

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("practice-theme")

  function update(theme) {
    root.dataset.theme = theme
    toggle.textContent = theme === "dark" ? "Light theme" : "Dark theme"
    toggle.hidden = false
  }

  update(root.dataset.theme)
  preference.addEventListener("change", () => update(savedTheme()))
  toggle.addEventListener("click", () => {
    const theme = root.dataset.theme === "dark" ? "light" : "dark"
    try {
      localStorage.setItem("funcs.theme", theme)
    } catch {}
    update(theme)
  })
})
