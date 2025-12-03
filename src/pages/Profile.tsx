"use client"

import type React from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { motion } from "framer-motion"
import { useProfile } from "../hooks/useProfile.ts"
import { useRBAC } from "../hooks/useRBAC.ts"
import { logout } from "../store/slices/authSlice.ts"
import { showNotification } from "../store/slices/uiSlice.ts"
import ProfileHeader from "../components/profile/ProfileHeader.tsx"
import ProfileForm from "../components/profile/ProfileForm.tsx"
import SkeletonLoader from "../components/common/SkeletonLoader.tsx"


const UserProfile: React.FC = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user, isLoading, updateProfile } = useProfile()
  const { hasRole } = useRBAC()
  const [isEditing, setIsEditing] = useState(false)

  const handleLogout = () => {
    dispatch(logout())
    navigate("/login")
  }


  console.log("debbuging the user data" , user);
  const handleProfileUpdate = async (data: any) => {
    try {
      await updateProfile(data)
      dispatch(
        showNotification({
          type: "success",
          message: "Profile updated successfully!",
        }),
      )
      setIsEditing(false)
    } catch (error) {
      dispatch(
        showNotification({
          type: "error",
          message: "Failed to update profile",
        }),
      )
    }
  }

  if (!user) {
    return <SkeletonLoader count={1} variant="card" height="400px" />
  }

  return (
 
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-foreground">Profile</h1>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(-1)}
                className="px-4 py-2 rounded-lg bg-muted text-foreground hover:bg-muted/80 transition-colors"
              >
                Back
              </motion.button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {/* Profile Header */}
            <ProfileHeader user={user} onEditClick={() => setIsEditing(true)} />

            {/* Profile Info & Edit Form */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Profile */}
              <div className="lg:col-span-2">
                {isEditing ? (
                  <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-foreground mb-6">Edit Profile</h2>
                    <ProfileForm user={user} onSubmit={handleProfileUpdate} isLoading={isLoading} />
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-card rounded-lg border border-border p-6 shadow-sm space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-4">Account Information</h3>
                      <div className="space-y-3">
                        <div className="pb-3 border-b border-border">
                          <p className="text-sm text-muted-foreground">Email</p>
                          <p className="text-foreground font-medium">{user.email}</p>
                        </div>
                        <div className="pb-3 border-b border-border">
                          <p className="text-sm text-muted-foreground">Phone</p>
                          <p className="text-foreground font-medium">{user.phone}</p>
                        </div>
                        <div className="pb-3 border-b border-border">
                          <p className="text-sm text-muted-foreground">Role</p>
                          <p className="text-foreground font-medium capitalize">{user.role}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Member Since</p>
                          <p className="text-foreground font-medium">{new Date(user.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Sidebar - Quick Actions */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                <div className="bg-card rounded-lg border border-border p-6 shadow-sm space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>

                  {hasRole("client") && (
                    <>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        onClick={() => navigate("/appointments")}
                        className="w-full py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                      >
                        My Appointments
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        onClick={() => navigate("/book-appointment")}
                        className="w-full py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                      >
                        Book Appointment
                      </motion.button>
                    </>
                  )}

                  {hasRole("staff") && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      onClick={() => navigate("/staff/dashboard")}
                      className="w-full py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                    >
                      Staff Dashboard
                    </motion.button>
                  )}

                  {hasRole("admin") && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      onClick={() => navigate("/admin")}
                      className="w-full py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                    >
                      Admin Dashboard
                    </motion.button>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    onClick={handleLogout}
                    className="w-full py-2 rounded-lg bg-error/10 text-error font-medium hover:bg-error/20 border border-error/20 transition-colors"
                  >
                    Logout
                  </motion.button>
                </div>

                {/* Notifications Preferences - Can be expanded */}
                <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Preferences</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-border cursor-pointer" />
                      <span className="text-sm text-foreground">Email notifications</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-border cursor-pointer" />
                      <span className="text-sm text-foreground">SMS reminders</span>
                    </label>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
 
  )
}

export default UserProfile
