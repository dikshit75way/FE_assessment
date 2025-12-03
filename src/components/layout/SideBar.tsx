"use client";

import type React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useRBAC } from "../../hooks/useRBAC";
import { useTheme } from "../../context/ThemeContext";
import ThemeToggle from "../common/ThemeToggle";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // icons
import { useAuth } from "../../hooks/useAuth";
import { logout } from "../../store/slices/authSlice";
import { useDispatch } from "react-redux";

const Sidebar: React.FC = () => {
  const { hasRole } = useRBAC();
  const location = useLocation();
  const { isDarkMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch()


  
  if (!user) return null;
  
  const navItems = [
    {
      path: "/book-appointment",
      label: "Book Appointment",
      icon: "📅",
      roles: ["client", "admin"],
    },
    {
      path: "/appointments",
      label: "My Appointments",
      icon: "📋",
      roles: ["client", "staff", "admin"],
    },
    {
      path: "/profile",
      label: "Profile",
      icon: "👤",
      roles: ["client", "staff", "admin"],
    },
    {
      path: "/staff/dashboard",
      label: "Dashboard",
      icon: "📊",
      roles: ["staff", "admin"],
    },
    { path: "/admin", label: "Admin Panel", icon: "⚙️", roles: ["admin"] },
    {
      path: "/admin/staff",
      label: "Staff Management",
      icon: "👥",
      roles: ["admin"],
    },
  ];
  
  const visibleItems = navItems.filter((item) =>
    item.roles.some((role) => hasRole(role))
);

const handleLogout = () => {
  dispatch(logout());
  navigate("/login");
};
  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold text-primary">AppointmentHub</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {visibleItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <motion.div key={item.path} whileHover={{ x: 4 }}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-foreground hover:bg-muted"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <div className="p-4 border-t border-border flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Theme</span>
        <ThemeToggle />
      </div>
    </>
  );

  return (
    <>
      {/* ---------- MOBILE TOP NAV BAR ---------- */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-border bg-card">
        <button onClick={() => setIsOpen(true)}>
          <Menu size={28} />
        </button>
        <div className="flex flex-crow items-center gap-1">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/profile")}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold"
          >
            {user.name.charAt(0)}
          </motion.button>

          {/* Logout */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-error/10 text-error text-sm sm:text-base font-medium hover:bg-error/20 transition-colors"
          >
            Logout
          </motion.button>
        </div>
      </div>

      {/* ---------- DESKTOP SIDEBAR ---------- */}
      <aside className="hidden lg:flex w-64 h-screen sticky top-0 border-r border-border bg-card shadow-sm flex-col">
        {sidebarContent}
      </aside>

      {/* ---------- MOBILE SLIDE-IN SIDEBAR ---------- */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark overlay */}
            <motion.div
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Sidebar */}
            <motion.aside
              className="fixed top-0 left-0 h-full w-64 bg-card z-50 border-r border-border shadow-xl flex flex-col"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 120 }}
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h1 className="text-lg font-bold text-primary">Menu</h1>
                <button onClick={() => setIsOpen(false)}>
                  <X size={26} />
                </button>
              </div>

              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
function dispatch(arg0: any) {
  throw new Error("Function not implemented.");
}
