import { useNotificationStore } from 'src/zustand/notificationStore'
import LoadingModal from './LoadingModal'

function GeneralModal() {
  const loading = useNotificationStore((state) => state.loading)
  const loadingMessage = useNotificationStore((state) => state.loadingMessage)

  return <>{loading ? <LoadingModal message={loadingMessage} /> : null}</>
}

export default GeneralModal
