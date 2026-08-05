export function useTidocDownloadModal() {
  const isTidocDownloadModalOpen = useState<boolean>('tidoc-download-modal-open', () => false)

  const openTidocDownloadModal = () => {
    isTidocDownloadModalOpen.value = true
  }

  const closeTidocDownloadModal = () => {
    isTidocDownloadModalOpen.value = false
  }

  return {
    isTidocDownloadModalOpen,
    openTidocDownloadModal,
    closeTidocDownloadModal
  }
}
