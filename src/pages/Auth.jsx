import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'

export function Login() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email:'', password:'' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.email) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Minimum 6 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    const ok = login(form.email, form.password)
    setLoading(false)
    if (ok) navigate('/dashboard')
  }

  const demoLogin = () => {
    setForm({ email:'demo@busgo.com', password:'demo123' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-orange-700 flex items-center justify-center p-4">
      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <span className="text-3xl">🚌</span>
              <span className="font-display text-2xl font-bold"><span className="text-orange-500">Bus</span><span className="text-gray-900 dark:text-white">Go</span></span>
            </Link>
            <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Welcome Back!</h1>
            <p className="text-gray-500 text-sm mt-1">Sign in to manage your bookings</p>
          </div>

          {/* Demo hint */}
          <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-3 mb-6 flex items-center justify-between">
            <div className="text-xs text-orange-700 dark:text-orange-400">
              <strong>Demo:</strong> demo@busgo.com / demo123
            </div>
            <button onClick={demoLogin} className="text-xs text-orange-600 font-bold hover:underline">Fill →</button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Email Address</label>
              <input type="email" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))}
                placeholder="email@example.com" className={`input-base ${errors.email?'border-red-400 focus:ring-red-400':''}`} />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Password</label>
              <div className="relative">
                <input type={showPass?'text':'password'} value={form.password} onChange={e=>setForm(p=>({...p,password:e.target.value}))}
                  placeholder="Enter your password" className={`input-base pr-10 ${errors.password?'border-red-400 focus:ring-red-400':''}`} />
                <button type="button" onClick={()=>setShowPass(v=>!v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPass?'🙈':'👁️'}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
                <input type="checkbox" className="accent-orange-500" /> Remember me
              </label>
              <button type="button" className="text-sm text-orange-500 hover:underline font-medium">Forgot password?</button>
            </div>
            <motion.button type="submit" disabled={loading} whileHover={{scale:1.02}} whileTap={{scale:0.98}}
              className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 flex items-center justify-center gap-2">
              {loading ? <><span className="animate-spin">⏳</span> Signing In...</> : '🔑 Sign In'}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">Don't have an account?{' '}
              <Link to="/register" className="text-orange-500 font-semibold hover:underline">Create Account</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function Register() {
  const { register } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name:'', email:'', phone:'', password:'', confirm:'', gender:'Male' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [agreed, setAgreed] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name || form.name.length < 2) e.name = 'Full name required (min 2 chars)'
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required'
    if (!form.phone || !/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Valid 10-digit Indian mobile required'
    if (!form.password || form.password.length < 6) e.password = 'Password min 6 characters'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    if (!agreed) e.terms = 'Please accept terms and conditions'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    register({ name: form.name, email: form.email, phone: form.phone, gender: form.gender })
    setLoading(false)
    navigate('/dashboard')
  }

  const fields = [
    { label:'Full Name', field:'name', type:'text', placeholder:'Your full name' },
    { label:'Email Address', field:'email', type:'email', placeholder:'email@example.com' },
    { label:'Phone Number', field:'phone', type:'tel', placeholder:'10-digit mobile number' },
    { label:'Password', field:'password', type:'password', placeholder:'Min 6 characters' },
    { label:'Confirm Password', field:'confirm', type:'password', placeholder:'Re-enter password' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-orange-700 flex items-center justify-center p-4 py-20">
      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <span className="text-3xl">🚌</span>
              <span className="font-display text-2xl font-bold"><span className="text-orange-500">Bus</span><span className="text-gray-900 dark:text-white">Go</span></span>
            </Link>
            <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-white">Create Account</h1>
            <p className="text-gray-500 text-sm mt-1">Start your journey with us today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(f => (
              <div key={f.field}>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">{f.label}</label>
                <input type={f.type} value={form[f.field]} onChange={e=>setForm(p=>({...p,[f.field]:e.target.value}))}
                  placeholder={f.placeholder} className={`input-base ${errors[f.field]?'border-red-400 focus:ring-red-400':''}`} />
                {errors[f.field] && <p className="text-red-500 text-xs mt-1">{errors[f.field]}</p>}
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Gender</label>
              <select value={form.gender} onChange={e=>setForm(p=>({...p,gender:e.target.value}))} className="input-base">
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
            <label className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
              <input type="checkbox" className="mt-0.5 accent-orange-500" checked={agreed} onChange={e=>setAgreed(e.target.checked)} />
              <span>I agree to the <button type="button" className="text-orange-500 hover:underline">Terms of Service</button> and <button type="button" className="text-orange-500 hover:underline">Privacy Policy</button></span>
            </label>
            {errors.terms && <p className="text-red-500 text-xs">{errors.terms}</p>}
            <motion.button type="submit" disabled={loading} whileHover={{scale:1.02}} whileTap={{scale:0.98}}
              className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 flex items-center justify-center gap-2">
              {loading ? <><span className="animate-spin">⏳</span> Creating Account...</> : '🚀 Create Account'}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">Already have an account?{' '}
              <Link to="/login" className="text-orange-500 font-semibold hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
