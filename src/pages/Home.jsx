import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SearchForm from '../components/bus/SearchForm'
import StarRating from '../components/ui/StarRating'
import { POPULAR_ROUTES, TESTIMONIALS, FAQS, WHY_CHOOSE_US, OPERATORS, OFFERS } from '../data'
import { formatCurrency, formatShortDate } from '../utils'

const fadeUp = { initial:{opacity:0,y:30}, whileInView:{opacity:1,y:0}, viewport:{once:true}, transition:{duration:0.5} }

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null)
  const navigate = useNavigate()

  return (
    <div className="bg-white dark:bg-gray-900">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-orange-700" />
        <div className="absolute inset-0 opacity-20"
          style={{backgroundImage:'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}} />
        {/* Animated buses */}
        <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden opacity-20">
          {[...Array(3)].map((_,i) => (
            <motion.div key={i} className="absolute bottom-4 text-6xl"
              initial={{x:-100}} animate={{x:'110vw'}}
              transition={{duration:12+i*4, repeat:Infinity, delay:i*5, ease:'linear'}}>
              🚌
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 py-24 text-center">
          <motion.div initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
            <span className="inline-block px-4 py-2 bg-orange-500/20 border border-orange-400/30 text-orange-300 rounded-full text-sm font-medium mb-6">
              🎉 India's Most Trusted Bus Booking Platform
            </span>
          </motion.div>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2}}
            className="text-4xl sm:text-6xl font-display font-extrabold text-white mb-6 leading-tight">
            Travel Smart,<br /><span className="text-orange-400">Travel Comfortable</span>
          </motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.4}}
            className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Book bus tickets instantly. Compare prices, choose your seat, and travel in comfort across India.
          </motion.p>

          {/* Stats */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.5}}
            className="flex justify-center gap-8 mb-10 flex-wrap">
            {[['5M+','Happy Travelers'],['500+','Bus Operators'],['10K+','Routes'],['24/7','Support']].map(([n,l]) => (
              <div key={l} className="text-center">
                <div className="text-3xl font-bold text-orange-400">{n}</div>
                <div className="text-sm text-white/70">{l}</div>
              </div>
            ))}
          </motion.div>

          {/* Search form */}
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.6}}>
            <SearchForm />
          </motion.div>
        </div>
      </section>

      {/* POPULAR ROUTES */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-3">Popular <span className="text-orange-500">Routes</span></h2>
            <p className="text-gray-500 dark:text-gray-400">Most booked routes by our travelers</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {POPULAR_ROUTES.map((route, i) => (
              <motion.div key={i} {...fadeUp} transition={{delay:i*0.05}}
                onClick={() => navigate(`/search?from=${route.from}&to=${route.to}&date=${new Date(Date.now()+86400000).toISOString().split('T')[0]}&passengers=1`)}
                className="glass-card p-5 cursor-pointer hover:shadow-xl transition-all hover:-translate-y-1 group">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🏙️</span>
                    <div>
                      <div className="font-bold text-gray-900 dark:text-white">{route.from} → {route.to}</div>
                      <div className="text-xs text-gray-500">{route.duration} journey</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-orange-500">{formatCurrency(route.price)}</div>
                    <div className="text-xs text-gray-400">onwards</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">🎫 {route.bookings.toLocaleString()} bookings</span>
                  <span className="text-xs text-orange-500 font-medium group-hover:underline">Book Now →</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-3">Why Choose <span className="text-orange-500">BusGo?</span></h2>
            <p className="text-gray-500 dark:text-gray-400">We make bus travel safe, easy, and affordable</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item, i) => (
              <motion.div key={i} {...fadeUp} transition={{delay:i*0.07}}
                className="glass-card p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED OPERATORS */}
      <section className="py-14 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-3">Featured <span className="text-orange-500">Operators</span></h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4">
            {OPERATORS.map((op, i) => (
              <motion.div key={op.id} {...fadeUp} transition={{delay:i*0.06}}
                className="glass-card px-6 py-4 flex items-center gap-3 hover:shadow-lg transition-all cursor-pointer hover:-translate-y-1">
                <span className="text-3xl">{op.logo}</span>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white text-sm">{op.name}</div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    ⭐ {op.rating} · {op.reviews.toLocaleString()} reviews
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFERS BANNER */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div {...fadeUp} className="text-center mb-8">
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-3">Hot <span className="text-orange-500">Deals</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {OFFERS.slice(0,3).map((offer, i) => (
              <motion.div key={offer.id} {...fadeUp} transition={{delay:i*0.08}}
                className={`bg-gradient-to-br ${offer.color} rounded-2xl p-5 text-white cursor-pointer hover:shadow-xl hover:scale-105 transition-all`}
                onClick={() => navigate('/offers')}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{offer.icon}</span>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold backdrop-blur-sm">
                    {offer.discount}{offer.type==='percent'?'%':'₹'} OFF
                  </span>
                </div>
                <h3 className="font-bold text-lg mb-1">{offer.title}</h3>
                <p className="text-white/80 text-sm mb-3">{offer.desc}</p>
                <div className="flex items-center justify-between">
                  <code className="bg-white/20 px-3 py-1 rounded-lg text-sm font-bold">{offer.code}</code>
                  <span className="text-xs text-white/70">Valid till {offer.validTill}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link to="/offers" className="px-6 py-3 border-2 border-orange-500 text-orange-500 font-bold rounded-xl hover:bg-orange-500 hover:text-white transition-all">
              View All Offers →
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-3">What Our <span className="text-orange-500">Travelers Say</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.id} {...fadeUp} transition={{delay:i*0.06}} className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.city} · {t.date}</div>
                  </div>
                </div>
                <StarRating rating={t.rating} size="sm" showNumber={false} />
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-3 leading-relaxed">"{t.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div {...fadeUp} className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-3">Frequently Asked <span className="text-orange-500">Questions</span></h2>
          </motion.div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <motion.div key={i} {...fadeUp} transition={{delay:i*0.05}}
                className="glass-card overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left">
                  <span className="font-medium text-gray-900 dark:text-white text-sm">{faq.q}</span>
                  <span className={`text-orange-500 transition-transform ml-4 flex-shrink-0 ${openFaq===i?'rotate-180':''}`}>▼</span>
                </button>
                {openFaq === i && (
                  <motion.div initial={{height:0}} animate={{height:'auto'}} className="px-5 pb-4">
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-14 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <motion.h2 {...fadeUp} className="text-3xl font-display font-bold mb-4">Ready to Book Your Journey?</motion.h2>
          <motion.p {...fadeUp} transition={{delay:0.1}} className="text-white/90 mb-8">Join 5 million+ happy travelers who trust BusGo for comfortable journeys.</motion.p>
          <motion.div {...fadeUp} transition={{delay:0.2}} className="flex justify-center gap-4 flex-wrap">
            <Link to="/register" className="px-8 py-3 bg-white text-orange-600 font-bold rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all">
              Get Started Free
            </Link>
            <Link to="/search" className="px-8 py-3 bg-white/20 text-white border border-white/40 font-bold rounded-xl hover:bg-white/30 transition-all">
              Search Buses
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
