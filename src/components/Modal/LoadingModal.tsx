import LoadingView from '../LoadingView'
import { ReactPortal } from '../ReactPortal'

const LoadingModal = ({ message }: { message?: string }) => (
  <ReactPortal wrapperId="react-portal-loading-container">
    <div className="relative flex size-full flex-col items-center justify-center bg-black/60">
      <div className="h-[100px] w-full shrink-0"></div>
      <div className="pointer-events-auto flex size-full items-center justify-center pb-[100px]">
        <div
          className={
            'relative flex flex-col items-center justify-center gap-4 rounded-xl border border-gray-100 bg-white p-6'
          }
        >
          <LoadingView size="large" />
          {message && (
            <p className="text-center text-sm text-gray-500">{message}</p>
          )}
        </div>
      </div>
    </div>
  </ReactPortal>
)

export default LoadingModal
