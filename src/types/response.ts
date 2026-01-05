export type BaseResponse<T> = {
  result: 'success' | 'error'
  code?: string
  message?: string
  data?: T | null
}
