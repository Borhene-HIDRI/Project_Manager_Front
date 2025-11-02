"use client"

import { useState, useRef, useEffect } from "react"
import { LogOut, Settings, User, HelpCircle } from "lucide-react"
import { logout } from "../Services/authServices"

export function UserDropdown({ userName, userEmail, userAvatar }) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleLogout = () => {
    console.log("User logged out")
     logout();
    setIsOpen(false)
  }

  const handleSettings = () => {
    console.log("Going to settings")
    // Add navigation to settings page
    setIsOpen(false)
  }

  const handleProfile = () => {
    console.log("Going to profile")
    // Add navigation to profile page
    setIsOpen(false)
  }

  const handleHelp = () => {
    console.log("Opening help")
    // Add help logic
    setIsOpen(false)
  }

  return (
    <div ref={dropdownRef} className="relative">
      {/* User Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        {/* Avatar */}
        <img
          src={userAvatar || "/placeholder.svg?height=40&width=40&query=user-avatar"}
          alt={userName}
          className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
        />
        {/* User Info */}
        <div className="hidden sm:block text-left">
          <p className="font-semibold text-gray-900 dark:text-white text-sm">{userName}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{userEmail}</p>
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50 overflow-hidden animate-in fade-in-0 zoom-in-95">
          {/* Header with User Info */}
          <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
            <p className="font-semibold text-gray-900 dark:text-white">{userName}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{userEmail}</p>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            {/* View Profile */}
            <button
              onClick={handleProfile}
              className="w-full px-4 py-2 text-left flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <User size={18} className="text-gray-500" />
              <span className="text-sm">View Profile</span>
            </button>

            {/* Settings */}
            <button
              onClick={handleSettings}
              className="w-full px-4 py-2 text-left flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <Settings size={18} className="text-gray-500" />
              <span className="text-sm">Settings</span>
            </button>

            {/* Help & Support */}
            <button
              onClick={handleHelp}
              className="w-full px-4 py-2 text-left flex items-center gap-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <HelpCircle size={18} className="text-gray-500" />
              <span className="text-sm">Help & Support</span>
            </button>

            {/* Divider */}
            <div className="my-2 border-t border-gray-200 dark:border-gray-700"></div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full px-4 py-2 text-left flex items-center gap-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <LogOut size={18} />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
