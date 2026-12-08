import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'

const ICONS = { booking:'🎫', offer:'🎁', reminder:'⏰', info:'ℹ️', system:'⚙️' }
const COLORS = {
  booking:'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
  offer:'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800',
  reminder:'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
  info:'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600',
  system:'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800',
}

export default function Notifications() {
  const { notifications, markAllNotificationsRead, unreadCount } = useApp()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-16">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Notifications</h1>
            {unreadCount > 0 && <p className="text-sm text-gray-500">{unreadCount} unread</p>}
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllNotificationsRead} className="text-sm text-orange-500 font-medium hover:underline">
              Mark all as read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔔</div>
            <p className="text-gray-500">No notifications yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notif, i) => (
              <motion.div key={notif.id}
                initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:i*0.04}}
                className={`p-4 rounded-2xl border flex items-start gap-4 ${COLORS[notif.type]||COLORS.info} ${!notif.read?'shadow-md':''}`}>
                <div className="text-2xl flex-shrink-0">{ICONS[notif.type]||'🔔'}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`font-semibold text-sm ${!notif.read?'text-gray-900 dark:text-white':'text-gray-700 dark:text-gray-300'}`}>{notif.title}</h3>
                    {!notif.read && <span className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0 mt-1" />}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{notif.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
