import { useEffect, useMemo } from 'react'
import { RouterProvider } from 'react-router'
import { createAppRouter } from 'src/route/appRoute'
import { DIContext } from 'src/utils/contexts/DIContext'
import { useUserStore } from 'src/zustand/userStore'
import * as hostAppService from './utils/hostapp'
import './css/index.css'
import './css/tailwind.css'
import GeneralModal from './components/Modal/GeneralModal'

const AppContent = () => {
  const { setUser } = useUserStore()

  useEffect(() => {
    const initApp = async () => {
      try {
        const initData = await hostAppService.init()
        setUser({
          mauid: initData.mauid,
          phoneNumber: initData.user?.phone,
          user: initData.user,
        })
      } catch (error) {
        console.error('Failed to initialize app:', error)
      }
    }

    initApp()
  }, [setUser])

  const router = useMemo(() => createAppRouter(), [])

  return (
    <>
      <RouterProvider router={router} />
      <GeneralModal />
    </>
  )
}

const App = ({ env }) => {
  return (
    <DIContext.Provider value={{ env }}>
      <AppContent />
    </DIContext.Provider>
  )
}

export default App
