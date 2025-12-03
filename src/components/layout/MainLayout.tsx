"use client"

import type React from "react"
import { motion } from "framer-motion"
import Sidebar from "./SideBar"
import Header from "./Header"
import Notification from "../common/Notification"

interface MainLayoutProps {
  children: React.ReactNode
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <><div className="h-screen flex flex-col lg:flex-row bg-background overflow-hidden">

      {/* Sidebar (desktop & mobile handled inside Sidebar component) */}
      <Sidebar />

      {/* Right section */}
      <div className="flex-1 flex flex-col min-h-0">

        {/* Header */}
        <div className="sticky top-0 z-30 bg-background border-b">
          <Header />
        </div>

        {/* Main content */}
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 overflow-y-auto p-4"
        >
          {children}
        </motion.main>
      </div>

    </div><Notification /></>
  )
}

export default MainLayout
