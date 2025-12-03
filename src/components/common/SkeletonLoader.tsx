"use client"

import type React from "react"
import { motion } from "framer-motion"

interface SkeletonLoaderProps {
  count?: number
  variant?: "card" | "text" | "circle" | "line"
  height?: string
  width?: string
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  count = 1,
  variant = "card",
  height = "200px",
  width = "100%",
}) => {
  const shimmerVariants = {
    initial: { backgroundPosition: "1000px 0" },
    animate: {
      backgroundPosition: "-1000px 0",
      transition: {
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
      },
    },
  }

  const getSkeletonClass = () => {
    switch (variant) {
      case "circle":
        return "rounded-full"
      case "text":
        return "rounded-md"
      default:
        return "rounded-lg"
    }
  }

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          variants={shimmerVariants}
          initial="initial"
          animate="animate"
          className={`${getSkeletonClass()} shimmer`}
          style={{
            height: variant === "circle" ? width : height,
            width,
          }}
        />
      ))}
    </>
  )
}

export default SkeletonLoader
