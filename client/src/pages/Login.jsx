import { NavLink, useNavigate } from "react-router-dom"
import { useState } from "react"
import { useForm } from 'react-hook-form'


function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm()

    const [serverError, setserverError] = useState('')
    const navigate = useNavigate()

    const onsubmit = async (form) => {
        setserverError('')
        try {
            let response = await fetch('http://localhost:3000/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: form.email,
                    password: form.password
                })
            })
            let data = await response.json()
            if (!response.ok) {
                return setserverError(data.message)
            }
            localStorage.setItem('token', data.token)
            localStorage.setItem('user', JSON.stringify(data.user))
            navigate('/', { replace: true })
        }
        catch (err) {
            setserverError('Unable to connect to the server')
        }
    }
    return (
        <>
            <div className="flex">
                <div className="hidden md:flex md:justify-center md:bg-gray-900 md:h-screen md:w-[50vw]">
                    <div className="h-screen flex flex-col justify-center items-center">
                        <div className="flex flex-col">
                            <div className="flex flex-col">
                                <span className="text-5xl">Organize Today</span>
                                <span className="text-5xl text-gray-400">Achieve Tomorrow</span>
                            </div>
                            <div className="mt-7 flex flex-col">
                                <span className="text-xl">Your tasks, your way.</span>
                                <span className="text-xl text-gray-400">Simple . Focused . Productive</span>
                            </div>

                            <div className="mt-8 flex flex-col gap-5">
                                <div className="flex flex-col"><span className="text-xl">Create and Organize tasks</span><span className="text-md text-gray-400">Add and manage you to-dos efficiently</span></div>
                                <div className="flex flex-col"><span className="text-xl">Set Priorities</span><span className="text-md text-gray-400">Focus on what matters most</span></div>
                                <div className="flex flex-col"><span className="text-xl">Stay on Track</span><span className="text-md text-gray-400">Build habits and achieve goals</span></div>
                                <div className="flex flex-col"><span className="text-xl">Sync everywhere</span><span className="text-md text-gray-400">Access your tasks anytime, anywhere</span></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-950 h-screen md:w-1/2 w-full ">
                    <div className="h-screen flex items-center flex-col gap-5">
                        <div className="mt-12"><span className="text-4xl font-bold">Welcome Back</span></div>
                        <div className="mt-6 mb-3"><img src="profile.png" alt="profile pic" /></div>
                        <form className="w-[90%] md:w-1/2 flex flex-col gap-3" onSubmit={handleSubmit(onsubmit)}>
                            <div className="flex flex-col"><span>Email</span>
                                <input type="Email" className="border border-white/50 h-10 w-full rounded-md" {...register('email', { required: 'Email is required' })} />
                                {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
                            </div>
                            <div className="flex flex-col"><span>Password</span>
                                <input type="password" className="border border-white/50 h-10 w-full rounded-md" {...register('password', { required: 'Password is required' })} />
                                {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
                            </div>
                            <div className="flex justify-center"><button type="submit" disabled={isSubmitting} className="border-white/50 w-full h-10 rounded-md bg-blue-500">{isSubmitting ? 'Logging in...' : 'Login'}</button></div>
                        </form>
                        <div className="flex gap-2"><span>Don't have an Account ?</span><NavLink to={'/register'} className={'text-blue-600 cursor-pointer'}>Sign Up</NavLink></div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login