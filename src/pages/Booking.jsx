import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { useForm } from '../hooks'
import { formatCurrency, calcTax, calcTotal, applyPromo } from '../utils'
import { OFFERS } from '../data'

const STEPS = ['Passenger Info', 'Summary', 'Payment', 'Confirmation']

export default function Booking() {
  const navigate = useNavigate()
  const { user, addBooking, showToast } = useApp()
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState(null)
  const [passengers, setPassengers] = useState([])
  const [promo, setPromo] = useState({ code:'', result:null })
  const [payMethod, setPayMethod] = useState('upi')
  const [processing, setProcessing] = useState(false)
  const [confirmedBooking, setConfirmedBooking] = useState(null)

  useEffect(() => {
    const saved = sessionStorage.getItem('bookingDraft')
    if (!saved) { navigate('/search'); return }
    const d = JSON.parse(saved)
    setDraft(d)
    // Init passenger forms
    setPassengers(d.seats.map((seat, i) => ({
      seat: seat.number, name: i===0 ? user?.name||'' : '',
      email: i===0 ? user?.email||'' : '', phone: i===0 ? user?.phone||'' : '',
      gender: 'Male', age: i===0 ? '25' : '', boardingPoint: d.bus?.boardingPoints?.[0]?.id || ''
    })))
  }, [])

  if (!draft) return null

  const baseAmount = draft.seats.reduce((s, seat) => s + seat.price, 0)
  const tax = calcTax(baseAmount)
  const discount = promo.result?.valid ? promo.result.discount : 0
  const total = calcTotal(baseAmount, tax, discount)

  const updatePassenger = (i, field, val) => {
    setPassengers(prev => prev.map((p, idx) => idx===i ? {...p, [field]:val} : p))
  }

  const validatePassengers = () => {
    for (const p of passengers) {
      if (!p.name || !p.email || !p.phone || !p.age) return false
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) return false
      if (!/^[6-9]\d{9}$/.test(p.phone)) return false
    }
    return true
  }

  const handleApplyPromo = () => {
    const r = applyPromo(promo.code, baseAmount, OFFERS)
    setPromo(p => ({...p, result:r}))
    if (r.valid) showToast(`${r.message} -${formatCurrency(r.discount)}`, 'success')
    else showToast(r.message, 'error')
  }

  const handlePayment = async () => {
    setProcessing(true)
    await new Promise(r => setTimeout(r, 2000))
    const booking = addBooking({
      busId: draft.bus.id, from: draft.from, to: draft.to, date: draft.date,
      departureTime: draft.bus.departure, arrivalTime: draft.bus.arrival, duration: draft.bus.duration,
      seats: draft.seats.map(s => s.number), passengers,
      operator: draft.bus.operator.name, busType: draft.bus.type,
      totalAmount: total, taxes: tax, promoDiscount: discount,
      paymentMethod: { upi:'UPI', credit:'Credit Card', debit:'Debit Card', netbanking:'Net Banking', wallet:'Wallet' }[payMethod],
      boardingPoint: draft.bus.boardingPoints?.[0]?.name || 'Central Bus Stand',
      droppingPoint: draft.bus.droppingPoints?.[0]?.name || 'Main Terminus',
    })
    setConfirmedBooking(booking)
    setProcessing(false)
    setStep(3)
    sessionStorage.removeItem('bookingDraft')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        {/* Step indicator */}
        <div className="flex items-center justify-center mb-8">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`flex items-center gap-2 ${i<=step?'text-orange-500':'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all
                  ${i<step?'bg-green-500 text-white':i===step?'bg-orange-500 text-white':'bg-gray-200 dark:bg-gray-700 text-gray-500'}`}>
                  {i<step?'✓':i+1}
                </div>
                <span className="hidden sm:block text-sm font-medium">{s}</span>
              </div>
              {i<STEPS.length-1 && <div className={`flex-1 h-px mx-3 ${i<step?'bg-orange-500':'bg-gray-200 dark:bg-gray-700'}`} />}
            </React.Fragment>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* STEP 0 — Passenger Info */}
          {step===0 && (
            <motion.div key="step0" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}}>
              <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6">Passenger Details</h2>
              <div className="space-y-4">
                {passengers.map((p, i) => (
                  <div key={i} className="glass-card p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-7 h-7 bg-orange-500 text-white rounded-lg flex items-center justify-center text-sm font-bold">{i+1}</div>
                      <span className="font-semibold text-gray-900 dark:text-white">Seat {p.seat} — Passenger {i+1}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Full Name *</label>
                        <input value={p.name} onChange={e=>updatePassenger(i,'name',e.target.value)} placeholder="Enter full name" required className="input-base text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Email *</label>
                        <input type="email" value={p.email} onChange={e=>updatePassenger(i,'email',e.target.value)} placeholder="email@example.com" required className="input-base text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Phone *</label>
                        <input value={p.phone} onChange={e=>updatePassenger(i,'phone',e.target.value)} placeholder="10-digit mobile number" required className="input-base text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Age *</label>
                        <input type="number" value={p.age} onChange={e=>updatePassenger(i,'age',e.target.value)} placeholder="Age" min="1" max="120" required className="input-base text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Gender</label>
                        <select value={p.gender} onChange={e=>updatePassenger(i,'gender',e.target.value)} className="input-base text-sm">
                          <option>Male</option><option>Female</option><option>Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Boarding Point</label>
                        <select value={p.boardingPoint} onChange={e=>updatePassenger(i,'boardingPoint',e.target.value)} className="input-base text-sm">
                          {draft.bus?.boardingPoints?.map(bp => <option key={bp.id} value={bp.id}>{bp.name} ({bp.time})</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}}
                  onClick={() => { if(!validatePassengers()){showToast('Please fill all required fields correctly','error');return} setStep(1) }}
                  className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors">
                  Continue to Summary →
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* STEP 1 — Summary */}
          {step===1 && (
            <motion.div key="step1" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}}>
              <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6">Booking Summary</h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  {/* Bus info */}
                  <div className="glass-card p-5">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Bus Details</div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{draft.bus?.operator?.logo}</span>
                      <div>
                        <div className="font-bold text-gray-900 dark:text-white">{draft.bus?.operator?.name}</div>
                        <div className="text-sm text-gray-500">{draft.bus?.busNumber} · {draft.bus?.type}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div><div className="text-2xl font-bold text-gray-900 dark:text-white">{draft.bus?.departure}</div><div className="text-xs text-gray-500">{draft.from}</div></div>
                      <div className="flex-1 text-center"><div className="text-xs text-gray-400">{draft.bus?.duration}</div><div className="h-px bg-gray-200 dark:bg-gray-700 my-1" /></div>
                      <div><div className="text-2xl font-bold text-gray-900 dark:text-white">{draft.bus?.arrival}</div><div className="text-xs text-gray-500">{draft.to}</div></div>
                    </div>
                  </div>
                  {/* Passengers */}
                  <div className="glass-card p-5">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Passengers ({passengers.length})</div>
                    {passengers.map((p,i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b last:border-0 dark:border-gray-700">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white text-sm">{p.name}</div>
                          <div className="text-xs text-gray-500">{p.gender} · Age {p.age} · {p.email}</div>
                        </div>
                        <span className="badge badge-orange">Seat {p.seat}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Fare */}
                <div className="glass-card p-5 h-fit">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">Fare Breakdown</div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between"><span className="text-gray-500">Base Fare ({draft.seats.length} seats)</span><span className="font-medium dark:text-white">{formatCurrency(baseAmount)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Taxes & Fees (9%)</span><span className="font-medium dark:text-white">{formatCurrency(tax)}</span></div>
                    {discount > 0 && <div className="flex justify-between text-green-600"><span>Promo Discount</span><span>-{formatCurrency(discount)}</span></div>}
                    <div className="border-t pt-3 dark:border-gray-700 flex justify-between font-bold"><span className="text-gray-900 dark:text-white">Total Amount</span><span className="text-orange-500 text-lg">{formatCurrency(total)}</span></div>
                  </div>
                  {/* Promo */}
                  <div className="mt-4">
                    <div className="text-xs font-semibold text-gray-500 mb-2">Promo Code</div>
                    <div className="flex gap-2">
                      <input value={promo.code} onChange={e=>setPromo(p=>({...p,code:e.target.value}))} placeholder="Enter code" className="input-base text-sm py-2 flex-1" />
                      <button onClick={handleApplyPromo} className="px-3 py-2 bg-orange-500 text-white rounded-xl text-sm font-medium hover:bg-orange-600 transition-colors">Apply</button>
                    </div>
                    {promo.result && <p className={`text-xs mt-1 ${promo.result.valid?'text-green-600':'text-red-500'}`}>{promo.result.message}</p>}
                  </div>
                </div>
              </div>
              <div className="mt-6 flex justify-between">
                <button onClick={()=>setStep(0)} className="px-6 py-3 border border-gray-200 dark:border-gray-700 rounded-xl font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">← Edit</button>
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={()=>setStep(2)} className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors">Proceed to Pay →</motion.button>
              </div>
            </motion.div>
          )}

          {/* STEP 2 — Payment */}
          {step===2 && (
            <motion.div key="step2" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}}>
              <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6">Secure Payment</h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="glass-card p-5">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">Payment Method</div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                      {[
                        {id:'upi',label:'UPI',icon:'📱'},
                        {id:'credit',label:'Credit Card',icon:'💳'},
                        {id:'debit',label:'Debit Card',icon:'💴'},
                        {id:'netbanking',label:'Net Banking',icon:'🏦'},
                        {id:'wallet',label:'Wallet',icon:'👛'},
                      ].map(m => (
                        <button key={m.id} type="button" onClick={()=>setPayMethod(m.id)}
                          className={`p-3 rounded-xl border-2 transition-all text-center
                            ${payMethod===m.id?'border-orange-500 bg-orange-50 dark:bg-orange-900/20':'border-gray-200 dark:border-gray-700 hover:border-orange-300'}`}>
                          <div className="text-2xl mb-1">{m.icon}</div>
                          <div className={`text-xs font-medium ${payMethod===m.id?'text-orange-700 dark:text-orange-400':'text-gray-600 dark:text-gray-400'}`}>{m.label}</div>
                        </button>
                      ))}
                    </div>
                    {/* Mock payment fields */}
                    {payMethod==='upi' && (
                      <div><label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">UPI ID</label>
                        <input placeholder="yourname@upi" className="input-base text-sm" /></div>
                    )}
                    {(payMethod==='credit'||payMethod==='debit') && (
                      <div className="space-y-3">
                        <div><label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Card Number</label>
                          <input placeholder="1234 5678 9012 3456" maxLength="19" className="input-base text-sm" /></div>
                        <div className="grid grid-cols-2 gap-3">
                          <div><label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Expiry</label><input placeholder="MM/YY" className="input-base text-sm" /></div>
                          <div><label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">CVV</label><input type="password" placeholder="***" maxLength="3" className="input-base text-sm" /></div>
                        </div>
                        <div><label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Name on Card</label><input placeholder="Your Name" className="input-base text-sm" /></div>
                      </div>
                    )}
                    {payMethod==='netbanking' && (
                      <div><label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Select Bank</label>
                        <select className="input-base text-sm"><option>Select your bank</option>{['SBI','HDFC Bank','ICICI Bank','Axis Bank','Kotak Bank','PNB','Union Bank'].map(b=><option key={b}>{b}</option>)}</select>
                      </div>
                    )}
                    {payMethod==='wallet' && (
                      <div><label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Select Wallet</label>
                        <select className="input-base text-sm"><option>Paytm Wallet</option><option>PhonePe</option><option>Amazon Pay</option><option>Mobikwik</option></select>
                      </div>
                    )}
                    <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                      <span>🔒</span> Your payment is 100% secured with SSL encryption
                    </div>
                  </div>
                </div>
                <div className="glass-card p-5 h-fit">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Payment Summary</div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-gray-500">{draft.from} → {draft.to}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Seats</span><span className="dark:text-white">{draft.seats.map(s=>s.number).join(', ')}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Base Fare</span><span className="dark:text-white">{formatCurrency(baseAmount)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Taxes</span><span className="dark:text-white">{formatCurrency(tax)}</span></div>
                    {discount>0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatCurrency(discount)}</span></div>}
                    <div className="border-t pt-2 dark:border-gray-700 flex justify-between font-bold">
                      <span className="text-gray-900 dark:text-white">Total</span>
                      <span className="text-orange-500 text-lg">{formatCurrency(total)}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex justify-between">
                <button onClick={()=>setStep(1)} className="px-6 py-3 border border-gray-200 dark:border-gray-700 rounded-xl font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">← Back</button>
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}} onClick={handlePayment} disabled={processing}
                  className="px-8 py-3 bg-green-600 hover:bg-green-700 disabled:opacity-70 text-white font-bold rounded-xl transition-colors flex items-center gap-2">
                  {processing ? <><span className="animate-spin">⏳</span> Processing...</> : `🔒 Pay ${formatCurrency(total)}`}
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* STEP 3 — Confirmation */}
          {step===3 && confirmedBooking && (
            <motion.div key="step3" initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} className="text-center py-8">
              <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:'spring',delay:0.2}}
                className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl">
                ✅
              </motion.div>
              <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-2">Booking Confirmed!</h2>
              <p className="text-gray-500 mb-2">Your journey is booked successfully</p>
              <div className="inline-block px-4 py-2 bg-orange-100 dark:bg-orange-900/30 rounded-xl mb-6">
                <span className="text-orange-700 dark:text-orange-400 font-mono font-bold">Booking ID: {confirmedBooking.id}</span>
              </div>
              <p className="text-sm text-gray-500 mb-8">A confirmation has been sent to your email</p>
              <div className="flex justify-center gap-4 flex-wrap">
                <motion.button whileHover={{scale:1.02}} onClick={()=>navigate(`/dashboard/bookings`)}
                  className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors">
                  🎫 View My Ticket
                </motion.button>
                <motion.button whileHover={{scale:1.02}} onClick={()=>navigate('/')}
                  className="px-6 py-3 border border-gray-200 dark:border-gray-700 rounded-xl font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  🏠 Back to Home
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
