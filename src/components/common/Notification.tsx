"use client"

import type React from "react"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../../store"
import { clearNotification } from "../../store/slices/uiSlice"
import { motion, AnimatePresence } from "framer-motion"

const Notification: React.FC = () => {
  const dispatch = useDispatch()
  const { notification } = useSelector((state: RootState) => state.ui)

  console.log("notification debug" , notification);

  useEffect(() => {
    if (notification.type) {
      const timer = setTimeout(() => {
        dispatch(clearNotification())
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [notification, dispatch])

 const getColors = () => {
  switch (notification.type) {
    case "success":
      return "bg-green-100 text-green-700 border-green-200"
    case "error":
      return "bg-red-100 text-red-700 border-red-200"
    case "warning":
      return "bg-yellow-100 text-yellow-700 border-yellow-200"
    case "info":
      return "bg-blue-100 text-blue-700 border-blue-200"
    default:
      return ""
  }
}


  return (
    <AnimatePresence>
      {notification.type && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`fixed top-12  right-5 p-4 rounded-lg border z-70 ${getColors()}`}
          role="alert"
        >
          {notification.message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Notification
