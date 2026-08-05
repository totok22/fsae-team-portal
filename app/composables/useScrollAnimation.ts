/**
 * Composable for managing scroll animations
 * Observes elements with .animate-on-scroll
 * and adds 'visible' class when they enter the viewport
 */
export function useScrollAnimation() {
  const initScrollAnimations = (): void => {
    if (!import.meta.client) return

    const animatedElements = document.querySelectorAll('.animate-on-scroll')
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    })

    animatedElements.forEach(el => {
      if (el.classList.contains('visible')) return
      observer.observe(el)
      
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible')
        observer.unobserve(el)
      }
    })
  }

  return {
    initScrollAnimations
  }
}
