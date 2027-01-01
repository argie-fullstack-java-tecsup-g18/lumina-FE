import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Toast } from './Toast'
import { ToastContext } from './ToastContext'
import type { ToastContextType, ToastData, ToastInput } from './ToastContext'

const TOAST_DURATION = 4000
const TOAST_EXIT_DURATION = 300

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toast, setToast] = useState<ToastData | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const hideTimerRef = useRef<number | null>(null)
  const removeTimerRef = useRef<number | null>(null)
  const nextIdRef = useRef(0)

  const clearTimers = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current)
      hideTimerRef.current = null
    }
    if (removeTimerRef.current !== null) {
      window.clearTimeout(removeTimerRef.current)
      removeTimerRef.current = null
    }
  }, [])

  const closeToast = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current)
      hideTimerRef.current = null
    }
    setIsVisible(false)
    if (removeTimerRef.current !== null) {
      window.clearTimeout(removeTimerRef.current)
    }
    removeTimerRef.current = window.setTimeout(() => {
      setToast(null)
      removeTimerRef.current = null
    }, TOAST_EXIT_DURATION)
  }, [])

  const showToast = useCallback(
    (input: ToastInput) => {
      clearTimers()
      nextIdRef.current += 1
      setToast({ ...input, id: nextIdRef.current })
      setIsVisible(true)
      hideTimerRef.current = window.setTimeout(() => {
        hideTimerRef.current = null
        closeToast()
      }, TOAST_DURATION)
    },
    [clearTimers, closeToast],
  )

  useEffect(() => clearTimers, [clearTimers])

  const value = useMemo<ToastContextType>(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toast toast={toast} isVisible={isVisible} onClose={closeToast} />
    </ToastContext.Provider>
  )
}

export default ToastProvider
