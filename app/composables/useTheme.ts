import { ref } from 'vue'

export function useTheme() {
    const currentTheme = ref<'light' | 'dark'>('light')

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
            setTheme('light')
        } else {
            setTheme('light')
        }
    }

    return {
        currentTheme,
        setTheme,
        toggleTheme,
        initTheme
    }
}
