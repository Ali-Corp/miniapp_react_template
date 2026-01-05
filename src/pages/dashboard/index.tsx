import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import Page, { PageContent, PageHeader } from 'src/components/Page'
import { useCustomNavigate } from 'src/route/useCustomNavigate'
import { useDI } from 'src/utils/hooks/useDI'
import { useUserStore } from 'src/zustand/userStore'

const DashboardPage = () => {
  const { t } = useTranslation()
  const { env } = useDI()
  const { user } = useUserStore()
  const { navigate } = useCustomNavigate()

  return (
    <Page type="primary">
      <PageHeader
        title={'Dashboard'}
        type="primary"
        className="bg-transparent"
      />
      <PageContent
        type="primary"
        className="no-scrollbar flex size-full flex-1 flex-col items-center bg-transparent"
      >
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
            <h1 className="mb-4 text-center text-3xl font-bold text-primary">
              {t('app_name')}
            </h1>
            <p className="mb-6 text-center text-gray-600">
              {t('welcome')} {user?.fullName || t('loading')}
            </p>

            <div className="space-y-3 rounded-md bg-gray-50 p-4 text-sm">
              <div className="flex justify-between">
                <span className="font-semibold">Environment:</span>
                <span className="text-gray-600">{env}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Host App:</span>
                <span className="text-gray-600">ALI</span>
              </div>
              {user && (
                <>
                  <div className="flex justify-between">
                    <span className="font-semibold">Phone:</span>
                    <span className="text-gray-600">{user.phone}</span>
                  </div>
                </>
              )}
            </div>

            <div className="mt-6 text-center text-xs text-gray-500">
              React Miniapp Template v1.0.0
            </div>

            {/* Navigation Demo */}
            <div className="mt-8 space-y-3">
              <h3 className="mb-4 text-center text-sm font-semibold text-gray-700">
                Router Navigation Demo
              </h3>
              <button
                onClick={() => navigate('/page-a')}
                className="w-full rounded-lg bg-blue-600 px-6 py-3 text-white"
              >
                Go to Page A
              </button>
              <button
                onClick={() => navigate('/page-b')}
                className="w-full rounded-lg bg-green-600 px-6 py-3 text-white"
              >
                Go to Page B
              </button>
              <button
                onClick={() => navigate('/page-c')}
                className="w-full rounded-lg bg-purple-600 px-6 py-3 text-white"
              >
                Go to Page C
              </button>
            </div>
          </div>
        </div>
      </PageContent>
    </Page>
  )
}

export default DashboardPage
