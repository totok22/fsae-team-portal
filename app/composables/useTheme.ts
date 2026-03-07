import { ref } from 'vue'

export function useTheme() {
    const currentTheme = ref<'light' | 'dark'>('dark')

    const syncThemeClasses = (theme: 'light' | 'dark') => {
        const root = document.documentElement
        root.classList.toggle('dark', theme === 'dark')
        root.classList.toggle('light', theme === 'light')
        root.classList.toggle('light-mode', theme === 'light')
    }

    const setTheme = (theme: 'light' | 'dark'): void => {
        currentTheme.value = theme
        if (import.meta.client) {
            document.documentElement.setAttribute('data-theme', theme)
            syncThemeClasses(theme)
            localStorage.setItem('theme', theme)
        }
    }

    const toggleTheme = (): void => {
        const newTheme = currentTheme.value === 'light' ? 'dark' : 'light'
        setTheme(newTheme)
    }

    const initTheme = (): void => {
        if (import.meta.client) {
            const stored = localStorage.getItem('theme')
            const attrTheme = document.documentElement.getAttribute('data-theme')
            const normalizedTheme: 'light' | 'dark' = stored === 'light' || attrTheme === 'light' ? 'light' : 'dark'
            setTheme(normalizedTheme)
        } else {
            setTheme('dark')
        }
    }

    return {
        currentTheme,
        setTheme,
        toggleTheme,
        initTheme
    }
}
