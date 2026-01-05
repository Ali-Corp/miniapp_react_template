import ReactDOM from 'react-dom/client'
import App from './App'
import { initI18n } from './i18n'
import { Env } from './types'
import 'src/css/tailwind.css'
import 'src/css/index.css'

const queryParamsToDict = (url: string): Record<string, string> | undefined => {
  const queryString = url.split('?')[1]
  if (!queryString) {
    return undefined
  }

  const pairs = queryString.split('&')
  const result: Record<string, string> = {}

  pairs.forEach((pair) => {
    const [key, value] = pair.split('=')
    result[decodeURIComponent(key)] = decodeURIComponent(value || '')
  })

  return result
}

const initApp = async () => {
  const queryParams = queryParamsToDict(window.location.href)

  // DEVELOPMENT | TESTING | null
  const env = queryParams?.['env'] as Env | null | undefined

  // const shortcut = queryParams?.['shortcut'] as Shortcut | null
  // const shortcutName = queryParams?.['shortcut_name']
  //   ? decodeURIComponent(queryParams['shortcut_name']).replace(/['"]/g, '')
  //   : null

  initI18n((queryParams?.language as 'vi' | 'en') || 'vi')

  // Initialize i18n
  initI18n('vi')

  // Render app
  const root = ReactDOM.createRoot(document.getElementById('root')!)
  root.render(<App env={env} />)
}

initApp()
