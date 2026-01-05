import { useTranslation } from 'react-i18next'

const ErrorPage = () => {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="mb-4 text-6xl font-bold text-error">500</h1>
        <p className="text-xl text-gray-600">{t('error')}</p>
      </div>
    </div>
  )
}

export default ErrorPage
