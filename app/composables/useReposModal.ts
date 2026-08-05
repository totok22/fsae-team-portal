export function useReposModal() {
  const isReposModalOpen = useState<boolean>('repos-modal-open', () => false)

  const openReposModal = () => {
    isReposModalOpen.value = true
  }

  const closeReposModal = () => {
    isReposModalOpen.value = false
  }

  return {
    isReposModalOpen,
    openReposModal,
    closeReposModal
  }
}