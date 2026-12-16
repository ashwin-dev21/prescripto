import { useState, useContext } from 'react'
import axios from 'axios'
import { AppContext } from '../context/AppContext'
import { useNavigate, Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const Login = () => {
  const { backendUrl, setToken } = useContext(AppContext)
  const navigate = useNavigate()

  const [state, setState] = useState('Sign Up')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    setLoading(true)

    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(`${backendUrl}/api/user/register`, { name, email, password })

        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
          toast.success('Account created successfully!')
          navigate('/')
        } else {
          toast.error(data.message)
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/user/login`, { email, password })

        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
          toast.success('Logged in successfully!')
          navigate('/')
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen flex flex-col items-center justify-center py-10 px-4'>
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-md bg-white border border-zinc-200/80 rounded-2xl p-8 sm:p-10 shadow-xl shadow-zinc-200/50 text-zinc-600'
      >
        {/* Brand Header */}
        <div className='flex items-center justify-between mb-6'>
          <div
            onClick={() => navigate('/')}
            className='flex items-center gap-2 cursor-pointer group'
          >
            <div className='w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg shadow-sm'>
              +
            </div>
            <span className='text-xl font-bold text-zinc-800 tracking-tight group-hover:text-primary transition-colors'>
              Prescripto
            </span>
          </div>

          <Link
            to='/'
            className='text-xs font-medium text-zinc-400 hover:text-zinc-700 transition-colors'
          >
            &larr; Home
          </Link>
        </div>

        {/* Title & Subtitle */}
        <div className='mb-6'>
          <h1 className='text-2xl font-bold text-zinc-800 tracking-tight'>
            {state === 'Sign Up' ? 'Create an account' : 'Welcome back'}
          </h1>
          <p className='text-sm text-zinc-500 mt-1'>
            {state === 'Sign Up'
              ? 'Sign up to book appointments with trusted doctors.'
              : 'Log in to manage your appointments and profile.'}
          </p>
        </div>

        {/* Form Fields */}
        <div className='space-y-4'>
          {state === 'Sign Up' && (
            <div>
              <label className='block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5'>
                Full Name
              </label>
              <input
                className='w-full px-3.5 py-2.5 text-sm text-zinc-800 bg-zinc-50/50 border border-zinc-300 rounded-lg outline-none transition-all focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10'
                type='text'
                placeholder='John Doe'
                onChange={(e) => setName(e.target.value)}
                value={name}
                required
              />
            </div>
          )}

          <div>
            <label className='block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5'>
              Email Address
            </label>
            <input
              className='w-full px-3.5 py-2.5 text-sm text-zinc-800 bg-zinc-50/50 border border-zinc-300 rounded-lg outline-none transition-all focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10'
              type='email'
              placeholder='name@example.com'
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            />
          </div>

          <div>
            <label className='block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5'>
              Password
            </label>
            <div className='relative'>
              <input
                className='w-full px-3.5 py-2.5 pr-11 text-sm text-zinc-800 bg-zinc-50/50 border border-zinc-300 rounded-lg outline-none transition-all focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10'
                type={showPassword ? 'text' : 'password'}
                placeholder='••••••••'
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
              />
              <button
                type='button'
                onClick={() => setShowPassword((prev) => !prev)}
                className='absolute inset-y-0 right-3 flex items-center text-xs font-medium text-zinc-400 hover:text-zinc-600 cursor-pointer'
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type='submit'
          disabled={loading}
          className='w-full mt-6 py-2.5 px-4 bg-primary hover:bg-primary/90 active:scale-[0.99] text-white font-medium rounded-lg text-sm shadow-md shadow-primary/20 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2'
        >
          {loading && (
            <span className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin' />
          )}
          {loading
            ? state === 'Sign Up'
              ? 'Creating Account...'
              : 'Logging in...'
            : state === 'Sign Up'
              ? 'Create Account'
              : 'Log In'}
        </button>

        {/* Mode Switcher */}
        <div className='mt-6 pt-5 border-t border-zinc-100 text-center text-sm text-zinc-500'>
          {state === 'Sign Up' ? (
            <p>
              Already have an account?{' '}
              <button
                type='button'
                onClick={() => setState('Login')}
                className='font-semibold text-primary hover:underline cursor-pointer'
              >
                Login here
              </button>
            </p>
          ) : (
            <p>
              Don&apos;t have an account?{' '}
              <button
                type='button'
                onClick={() => setState('Sign Up')}
                className='font-semibold text-primary hover:underline cursor-pointer'
              >
                Create one
              </button>
            </p>
          )}
        </div>
      </form>
    </div>
  )
}

export default Login