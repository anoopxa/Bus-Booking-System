import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FAQS } from '../data'
import { useApp } from '../context/AppContext'

const CHAT_BOT_REPLIES = [
  "Thanks for reaching out! How can I help you today?",
  "I understand your concern. Let me check that for you.",
  "Your booking details are being fetched. Please hold on.",
  "For cancellations, you can go to My Bookings → Select booking → Cancel. Refund takes 5-7 days.",
  "Our buses have WiFi, charging points, and CCTV for your safety.",
  "You can track your bus in real-time from the My Bookings section.",
  "Is there anything else I can help you with?",
]

export default function Support() {
  const { showToast } = useApp()
  const [openFaq, setOpenFaq] = useState(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from:'bot', text:'👋 Hi! I\'m BusGo Assistant. How can I help you today?', time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) }
  ])
  const [chatInput, setChatInput] = useState('')
  const [typing, setTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const [contactForm, setContactForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [formSent, setFormSent] = useState(false)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior:'smooth' })
  }, [messages, typing])

  const sendMessage = () => {
    if (!chatInput.trim()) return
    const userMsg = { from:'user', text: chatInput, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) }
    setMessages(prev => [...prev, userMsg])
    setChatInput('')
    setTyping(true)
    setTimeout(() => {
      const reply = CHAT_BOT_REPLIES[Math.floor(Math.random() * CHAT_BOT_REPLIES.length)]
      setMessages(prev => [...prev, { from:'bot', text:reply, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) }])
      setTyping(false)
    }, 1200)
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    if (!contactForm.name || !contactForm.email || !contactForm.message) { showToast('Please fill all required fields', 'error'); return }
    setFormSent(true)
    showToast('Message sent! We\'ll get back to you within 24 hours.', 'success')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-16">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-700 to-blue-900 py-14 mb-10">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <div className="text-5xl mb-4">💬</div>
          <h1 className="text-4xl font-display font-bold mb-3">Help & Support</h1>
          <p className="text-white/90">We're here to help you 24/7. Find answers or contact our team.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        {/* Quick help cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { icon:'📞', title:'Call Us', sub:'1800-XXX-XXXX', desc:'Mon–Sun 6AM–11PM' },
            { icon:'📧', title:'Email Us', sub:'support@busgo.com', desc:'Reply within 24hrs' },
            { icon:'💬', title:'Live Chat', sub:'Available Now', desc:'Instant responses' },
            { icon:'❓', title:'Help Center', sub:'500+ Articles', desc:'Self-service guides' },
          ].map(card => (
            <motion.div key={card.title} whileHover={{scale:1.02}}
              className="glass-card p-5 text-center cursor-pointer hover:shadow-lg transition-all"
              onClick={card.title==='Live Chat' ? ()=>setChatOpen(true) : undefined}>
              <div className="text-3xl mb-3">{card.icon}</div>
              <div className="font-bold text-gray-900 dark:text-white text-sm">{card.title}</div>
              <div className="text-orange-500 font-medium text-sm mt-1">{card.sub}</div>
              <div className="text-gray-400 text-xs mt-1">{card.desc}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-5">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <motion.div key={i} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}}
                  className="glass-card overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq===i ? null : i)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left">
                    <span className="font-medium text-gray-900 dark:text-white text-sm pr-4">{faq.q}</span>
                    <span className={`text-orange-500 transition-transform flex-shrink-0 ${openFaq===i?'rotate-180':''}`}>▼</span>
                  </button>
                  <AnimatePresence>
                    {openFaq===i && (
                      <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}
                        className="px-5 pb-4 overflow-hidden">
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-5">Send a Message</h2>
            {formSent ? (
              <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} className="glass-card p-10 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm">We'll get back to you at {contactForm.email} within 24 hours.</p>
                <button onClick={()=>{setFormSent(false);setContactForm({name:'',email:'',subject:'',message:''})}}
                  className="mt-5 px-5 py-2.5 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 transition-colors">
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleContactSubmit} className="glass-card p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Your Name *</label>
                    <input value={contactForm.name} onChange={e=>setContactForm(p=>({...p,name:e.target.value}))} placeholder="Full Name" className="input-base text-sm" required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Email *</label>
                    <input type="email" value={contactForm.email} onChange={e=>setContactForm(p=>({...p,email:e.target.value}))} placeholder="email@example.com" className="input-base text-sm" required />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Subject</label>
                  <select value={contactForm.subject} onChange={e=>setContactForm(p=>({...p,subject:e.target.value}))} className="input-base text-sm">
                    <option value="">Select a topic</option>
                    <option>Booking Issue</option><option>Cancellation & Refund</option>
                    <option>Payment Problem</option><option>Technical Issue</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Message *</label>
                  <textarea rows={5} value={contactForm.message} onChange={e=>setContactForm(p=>({...p,message:e.target.value}))} placeholder="Describe your issue in detail..." className="input-base text-sm resize-none" required />
                </div>
                <motion.button type="submit" whileHover={{scale:1.02}} whileTap={{scale:0.98}}
                  className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors">
                  📤 Send Message
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Live Chat widget */}
      <div className="fixed bottom-6 right-6 z-40">
        <AnimatePresence>
          {chatOpen && (
            <motion.div initial={{opacity:0,scale:0.9,y:20}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:0.9,y:20}}
              className="mb-4 w-80 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
              {/* Chat header */}
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white">🤖</div>
                  <div>
                    <div className="text-white font-semibold text-sm">BusGo Assistant</div>
                    <div className="flex items-center gap-1 text-xs text-white/80"><span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" /> Online</div>
                  </div>
                </div>
                <button onClick={()=>setChatOpen(false)} className="text-white/80 hover:text-white">✕</button>
              </div>
              {/* Messages */}
              <div className="h-64 overflow-y-auto p-4 space-y-3">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.from==='user'?'justify-end':''}`}>
                    <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${msg.from==='bot' ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-tl-sm' : 'bg-orange-500 text-white rounded-tr-sm'}`}>
                      <p>{msg.text}</p>
                      <p className={`text-xs mt-1 ${msg.from==='bot'?'text-gray-400':'text-white/70'}`}>{msg.time}</p>
                    </div>
                  </div>
                ))}
                {typing && (
                  <div className="flex gap-1 items-center px-3 py-2 w-16 bg-gray-100 dark:bg-gray-700 rounded-2xl rounded-tl-sm">
                    {[0,1,2].map(i=><div key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:`${i*0.15}s`}} />)}
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              {/* Input */}
              <div className="p-3 border-t dark:border-gray-700 flex gap-2">
                <input value={chatInput} onChange={e=>setChatInput(e.target.value)}
                  onKeyDown={e=>e.key==='Enter'&&sendMessage()}
                  placeholder="Type a message..." className="flex-1 px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 outline-none" />
                <button onClick={sendMessage} className="w-9 h-9 bg-orange-500 hover:bg-orange-600 text-white rounded-xl flex items-center justify-center text-sm transition-colors">➤</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button whileHover={{scale:1.1}} whileTap={{scale:0.9}} onClick={()=>setChatOpen(v=>!v)}
          className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl hover:shadow-orange-300 transition-all">
          {chatOpen ? '✕' : '💬'}
        </motion.button>
      </div>
    </div>
  )
}
