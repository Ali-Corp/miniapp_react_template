import { useEffect, useEffectEvent, useState } from 'react'
import { MiniAppKeyboardEvents } from '@ali-corp/js-miniapp-sdk'
import { addEventListener, removeEventListener } from 'src/utils/hostapp'
import { useViewport } from './useViewport'

function useKeyboardHeight() {
  const [keyboardHeight, setKeyboardHeight] = useState(0.0)
  const { viewportHeight } = useViewport()

  const keyboardShowCb = useEffectEvent((e: CustomEvent) => {
    // const { message } = e.detail
    // const navigationBarHeightValue = e.detail.navigationBarHeight
    // const screenHeightValue = e.detail.screenHeight;
    // const keyboardHeightValue = e.detail.keyboardHeight;
    console.log('keyboardShowCb', e.detail, 'viewportHeight', viewportHeight)
    setKeyboardHeight(parseFloat(e.detail?.keyboardHeight || '0.0'))
  })

  const keyboardHideCb = useEffectEvent(() => {
    setKeyboardHeight(0)
  })

  useEffect(() => {
    addEventListener(MiniAppKeyboardEvents.KEYBOARDSHOWN, keyboardShowCb)

    return () => {
      removeEventListener(MiniAppKeyboardEvents.KEYBOARDSHOWN, keyboardShowCb)
    }
  }, [])

  useEffect(() => {
    addEventListener(MiniAppKeyboardEvents.KEYBOARDHIDDEN, keyboardHideCb)

    return () => {
      removeEventListener(MiniAppKeyboardEvents.KEYBOARDHIDDEN, keyboardHideCb)
    }
  }, [])

  return { keyboardHeight }
}

export { useKeyboardHeight }
