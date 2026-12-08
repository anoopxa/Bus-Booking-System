import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🚌</span>
              <span className="font-display text-xl font-bold text-white"><span className="text-orange-500">Bus</span>Go</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">India's most trusted bus booking platform. Comfortable journeys, best prices, always on time.</p>
            <div className="flex gap-3 mt-5 text-xl">
              {['📘','🐦','📷','▶️'].map((icon, i) => (
                <button key={i} className="hover:text-orange-500 transition-colors">{icon}</button>
              ))}
            </div>
          </div>
          {[
            { title:'Quick Links', links:[{l:'Home','to':'/'},{l:'Search Buses',to:'/search'},{l:'Offers',to:'/offers'},{l:'Support',to:'/support'},{l:'Admin Panel',to:'/admin'}] },
            { title:'Support', links:[{l:'Help Center',to:'/support'},{l:'FAQs',to:'/support'},{l:'Contact Us',to:'/support'},{l:'Live Chat',to:'/support'}] },
            { title:'Legal', links:[{l:'Privacy Policy',to:'/'},{l:'Terms of Service',to:'/'},{l:'Refund Policy',to:'/'},{l:'Cookie Policy',to:'/'}] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="font-semibold text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map(lk => (
                  <li key={lk.l}><Link to={lk.to} className="text-sm hover:text-orange-500 transition-colors">{lk.l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-500">© 2025 BusGo. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Secure payments by</span>
            {['💳','🏦','📱'].map((i, k) => <span key={k} className="text-xl">{i}</span>)}
          </div>
        </div>
      </div>
    </footer>
  )
}
