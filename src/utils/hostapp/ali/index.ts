import MiniApp, {
  AppViewProps,
  Contact,
  HostAppEvents,
  MiniAppEvents,
  MiniAppKeyboardEvents,
} from '@ali-corp/js-miniapp-sdk'
import { InitData } from 'src/types/initData'
import { User } from 'src/types/user'

export type { Contact }
export { HostAppEvents, MiniAppEvents, MiniAppKeyboardEvents }

export const init = async (): Promise<InitData> => {
  let mauid = ''
  let user: User = {
    phone: '',
    fullName: '',
    avatar: '',
  }

  let initParamsStr = ''
  if (import.meta.env.MODE === 'development') {
    // Development mode - use test data
    mauid = 'dev-test-mauid'
    user = {
      phone: '0123456789',
      fullName: 'Test User',
      avatar: '',
    }
    initParamsStr = ''
  } else {
    // Production mode - get real data from ALI SDK
    initParamsStr = await MiniApp.init()

    const userInfo = await MiniApp.user.getUserInfo()

    if (await MiniApp.user.isLoggedIn()) {
      mauid = await MiniApp.getMauid()
    }

    user = {
      phone: userInfo.phoneNumber,
      fullName: userInfo.fullName,
      avatar: userInfo.avatar,
    }
  }

  const decodedURL = decodeURIComponent(`https://example.com?${initParamsStr}`)
  const { searchParams } = new URL(decodedURL)
  const initParams = Object.fromEntries(searchParams)

  console.log('initParams', initParams)

  return {
    mauid,
    user,
  }
}

export const triggerLoginUI = () => {
  if (import.meta.env.MODE === 'development') {
    return
  }
  MiniApp.user.triggerLoginUI()
}

export const openWebPage = (url: string) => {
  if (import.meta.env.MODE === 'development') {
    return
  }
  MiniApp.miniappUtils.openWebView(url)
}

export const openPhoneCall = (phone: string) => {
  if (import.meta.env.MODE === 'development') {
    return
  }
  MiniApp.miniappUtils.openPhone(phone)
}

export const openMiniApp = ({
  miniAppId,
  queryParams,
}: {
  miniAppId: string
  queryParams?: Record<string, string>
}): Promise<string> => {
  if (import.meta.env.MODE === 'development') {
    return new Promise<string>((resolve) => setTimeout(resolve, 2000))
  }

  const params = { ...(queryParams || {}) }
  for (const key in params) {
    const element = params[key]
    params[key] = encodeURIComponent(element)
  }

  return MiniApp.miniappUtils.openMiniApp({
    appId: miniAppId,
    queryParams: params,
  })
}

export const getPlatform = () => {
  return MiniApp.getPlatform()
}

export const getDeviceId = async () => {
  if (import.meta.env.MODE === 'development') {
    return '110CD706-8035-40DA-9DDC-01C4244ECC66'
  }
  return await MiniApp.getDeviceId()
}

export const configAppView = ({
  appViewProps,
}: {
  appViewProps: AppViewProps
}) => {
  if (import.meta.env.MODE === 'development') {
    return
  }
  MiniApp.miniappUtils.configAppView(appViewProps)
}

export const setCloseAlert = async ({
  shouldDisplay,
  title,
  description,
}: {
  shouldDisplay: boolean
  title: string
  description: string
}) => {
  if (import.meta.env.MODE === 'development') {
    return
  }
  await MiniApp.miniappUtils.setCloseAlert({
    shouldDisplay,
    title,
    description,
  })
}

export const dismiss = async () => {
  if (import.meta.env.MODE === 'development') {
    return
  }
  await MiniApp.miniappUtils.closeMiniApp(false)
}

export const scanQrCode = async () => {
  if (import.meta.env.MODE === 'development') {
    return ''
  }
  const result = await MiniApp.miniappUtils.scanQRCode()
  return result
}

export const chooseImage = async ({
  sourceType,
  cameraType,
  aspectRatio,
}: {
  sourceType?: 'camera' | 'photoLibrary'
  cameraType?: 'front' | 'back'
  aspectRatio?: number
}) => {
  if (import.meta.env.MODE === 'development') {
    return null
  }

  const result = await MiniApp.media.chooseImage({
    sourceType: sourceType,
    cameraType: cameraType,
    aspectRatio: aspectRatio,
    maxItems: 1,
    maxWidth: 960,
    maxHeight: 960,
    quality: 1,
  })

  return result
}

export const setStorage = async (data: { [k: string]: string }) => {
  // if (import.meta.env.MODE === "development") {
  Object.keys(data).forEach((key) => {
    localStorage.setItem(key, data[key])
  })
  return
  // }
  // return await MiniApp.secureStorageService.setItems(data);
}

export const getStorage = async (key: string) => {
  // if (import.meta.env.MODE === "development") {
  return localStorage.getItem(key)
  // }
  // return await MiniApp.secureStorageService.getItem(key);
}

export const removeStorage = async (key: string[]) => {
  // if (import.meta.env.MODE === "development") {
  key.forEach((k) => {
    localStorage.removeItem(k)
  })
  //   return;
  // }
  // await MiniApp.secureStorageService.removeItems(key);
}

export const startPhoneCall = async (phone: string) => {
  if (import.meta.env.MODE === 'development') {
    return
  }
  await MiniApp.miniappUtils.openPhone(phone)
}

export const choosePhoneContact = async (): Promise<
  Contact | null | undefined
> => {
  if (import.meta.env.MODE === 'development') {
    return
  }
  const contact = await MiniApp.user.choosePhoneContact()
  return contact
}

export const sendJsonToHostapp = async (data: Record<string, unknown>) => {
  if (import.meta.env.MODE === 'development') {
    return
  }
  MiniApp.universalBridge.sendJsonToHostapp(JSON.stringify(data))
}
// export const startOTTOutgoingCall = async ({
//   agencyConfig,
//   user,
//   contact,
// }: {
//   agencyConfig: AgencyConfig;
//   user: User;
//   contact: Contact;
// }) => {
//   console.log("🚀 ~ agencyConfig:", agencyConfig);
//   return MiniApp.voipService.startVoIPCall({
//     config: agencyConfig.callConfig,
//     data: {
//       callerMauid: user.mauid,
//       callerId: user.phone,
//       callerName: user.fullName,
//       callerAvatar: "",
//       calleeId: contact.phone,
//       calleeAvatar: "",
//       calleeName: contact.fullName,
//       type: 3,
//       metadata: {
//         agency_from: agencyConfig.agencyId,
//         agency_to: contact.id,
//       },
//     },
//   });
// };

// ============================================================================
// Event Listeners - General Purpose API
// ============================================================================
type MiniAppSDKEvent =
  | MiniAppEvents.RESUME
  | MiniAppEvents.PAUSE
  | MiniAppEvents.REQUEST_GO_BACK
  | MiniAppKeyboardEvents.KEYBOARDSHOWN
  | MiniAppKeyboardEvents.KEYBOARDHIDDEN
  | HostAppEvents.SCREEN_DIMENSION_CHANGE
  | HostAppEvents.RECEIVE_JSON_INFO

/**
 * Add an event listener that will be called every time the event is triggered
 * @param eventName - The event to listen for (use HostAppEvents, MiniAppEvents, or MiniAppKeyboardEvents)
 * @param listener - The callback function
 * @example
 * addEventListener(HostAppEvents.RECEIVE_JSON_INFO, (e) => console.log(e))
 * addEventListener(MiniAppKeyboardEvents.KEYBOARDSHOWN, (e) => console.log(e))
 */
export const addEventListener = (
  eventName: MiniAppSDKEvent,
  listener: (e: CustomEvent) => void,
) => {
  if (import.meta.env.MODE === 'development') {
    console.log(`[Dev] addEventListener: ${eventName}`)
    return
  }
  MiniApp.event.on(eventName, listener)
}

/**
 * Add an event listener that will be called only once
 * @param eventName - The event to listen for (use HostAppEvents, MiniAppEvents, or MiniAppKeyboardEvents)
 * @param listener - The callback function
 * @example
 * addEventListenerOnce(MiniAppEvents.RESUME, (e) => console.log('Resume once'))
 */
export const addEventListenerOnce = (
  eventName: MiniAppSDKEvent,
  listener: (e: CustomEvent) => void,
) => {
  if (import.meta.env.MODE === 'development') {
    console.log(`[Dev] addEventListenerOnce: ${eventName}`)
    return
  }
  MiniApp.event.once(eventName, listener)
}

/**
 * Remove an event listener
 * @param eventName - The event to stop listening for (use HostAppEvents, MiniAppEvents, or MiniAppKeyboardEvents)
 * @param listener - The callback function to remove
 * @example
 * removeEventListener(HostAppEvents.RECEIVE_JSON_INFO, myHandler)
 */
export const removeEventListener = (
  eventName: MiniAppSDKEvent,
  listener: (e: CustomEvent) => void,
) => {
  if (import.meta.env.MODE === 'development') {
    console.log(`[Dev] removeEventListener: ${eventName}`)
    return
  }
  MiniApp.event.off(eventName, listener)
}
