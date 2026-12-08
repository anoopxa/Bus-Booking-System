import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useApp } from '../../context/AppContext'

const icons = { success:'✅', error:'❌', info:'ℹ️', warning:'⚠️' }

export default function ToastContainer() {
  const { toasts } = useApp()
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div
            key={t.id}
            initial={{ opacity:0, x:80, scale:0.9 }}
            animate={{ opacity:1, x:0, scale:1 }}
            exit={{ opacity:0, x:80, scale:0.9 }}
            className={`toast toast-${t.type} pointer-events-auto`}
          >
            <span>{icons[t.type]}</span>
            <span>{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
