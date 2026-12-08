import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { OFFERS } from '../data'
import { useApp } from '../context/AppContext'

const CATEGORIES = ['all','first-time','student','seasonal','cashback']

export default function Offers() {
  const { showToast } = useApp()
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('all')
  const [copiedCode, setCopiedCode] = useState(null)

  const filtered = activeCategory === 'all' ? OFFERS : OFFERS.filter(o => o.category === activeCategory)

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code).catch(()=>{})
    setCopiedCode(code)
    showToast(`Promo code "${code}" copied!`, 'success')
    setTimeout(() => setCopiedCode(null), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-16">
      {/* Hero */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-700 py-14 mb-10">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <motion.div initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}}>
            <div className="text-5xl mb-4">🎁</div>
            <h1 className="text-4xl font-display font-bold mb-3">Exclusive Offers & Deals</h1>
            <p className="text-white/90">Save big on your next journey with our amazing discounts</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        {/* Category filter */}
        <div className="flex gap-3 mb-8 flex-wrap">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all
                ${activeCategory===cat ? 'bg-orange-500 text-white shadow-md' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-orange-300'}`}>
              {cat === 'all' ? '🎯 All Offers' : cat === 'first-time' ? '🎉 First Time' : cat === 'student' ? '🎓 Student' : cat === 'seasonal' ? '🌟 Seasonal' : '💰 Cashback'}
            </button>
          ))}
        </div>

        {/* Offers grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filtered.map((offer, i) => (
            <motion.div key={offer.id}
              initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.07}}
              className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all">
              <div className={`bg-gradient-to-br ${offer.color} p-6 text-white`}>
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{offer.icon}</span>
                  <span className="px-3 py-1 bg-white/25 rounded-full text-sm font-bold backdrop-blur-sm">
                    {offer.discount}{offer.type==='percent'?'%':'₹'} OFF
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-1">{offer.title}</h3>
                <p className="text-white/85 text-sm leading-relaxed mb-4">{offer.desc}</p>
                <div className="text-xs text-white/70">Min booking: ₹{offer.minAmount} · Valid till {offer.validTill}</div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Promo Code</div>
                  <code className="text-base font-bold text-gray-900 dark:text-white tracking-widest">{offer.code}</code>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleCopy(offer.code)}
                    className={`px-3 py-2 rounded-xl text-sm font-bold transition-all
                      ${copiedCode===offer.code ? 'bg-green-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-orange-100 dark:hover:bg-orange-900/20'}`}>
                    {copiedCode===offer.code ? '✅ Copied!' : '📋 Copy'}
                  </button>
                  <button onClick={() => navigate('/search')}
                    className="px-3 py-2 bg-orange-500 text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors">
                    Use Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* How to use */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5 text-center">How to Use Promo Codes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            {[
              { step:'1', icon:'🔍', title:'Search Route', desc:'Find your desired bus route and date' },
              { step:'2', icon:'💺', title:'Select Seats', desc:'Choose your preferred seats' },
              { step:'3', icon:'🏷️', title:'Apply Code', desc:'Enter promo code in the booking summary' },
              { step:'4', icon:'✅', title:'Save & Confirm', desc:'Enjoy discounted fare on your journey!' },
            ].map(s => (
              <div key={s.step} className="text-center">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full flex items-center justify-center text-xl mx-auto mb-3">{s.icon}</div>
                <div className="font-bold text-gray-900 dark:text-white mb-1">{s.title}</div>
                <div className="text-sm text-gray-500">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
