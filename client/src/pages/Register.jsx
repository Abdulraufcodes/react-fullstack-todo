import { NavLink, useNavigate } from "react-router-dom"
import { useForm } from 'react-hook-form'
import { useState } from "react"

function Register() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting }
    } = useForm()

const [serverError, setserverError] = useState('')
    const navigate = useNavigate()

    const onsubmit = async (form) => {
        setserverError('')
        try {
            let response = await fetch('http://localhost:3000/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    password: form.password
                })
            })
            let data = await response.json()
            if (response.ok === false) {
                return setserverError(data.message)
            }
            
            navigate('/login',{replace:true})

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
                        <div className="mt-8"><span className="text-4xl font-bold">Create an Account</span></div>
                        <div className="mt-1"><img src="profile.png" alt="profile pic" /></div>
                        
                        {serverError && <p className="text-sm text-red-600">{serverError}</p>}


                        <form className="w-[90%] md:w-1/2 flex flex-col gap-3" onSubmit={handleSubmit(onsubmit)}>
                            <div className="flex flex-col"><span>Name</span>
                                <input type="text" className="border border-white/50 h-10 w-full rounded-md" {...register('name', {
                                    required: 'Name is required',
                                    minLength: { value: 2, message: 'min 2 characters' },
                                    maxLength: { value: 10, message: 'max 10 characters' }
                                })} />
                                {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
                            </div>
                            <div className="flex flex-col"><span>Email</span>
                                <input type="email" className="border border-white/50 h-10 w-full rounded-md" {...register('email', {
                                    required: 'Email is required'
                                })} />
                                {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
                            </div>
                            <div className="flex flex-col"><span>Password</span>
                                <input type="password" className="border border-white/50 h-10 w-full rounded-md" {...register('password', {
                                    required: 'Password is required',
                                    minLength: { value: 6, message: 'min 6 characters' },
                                    maxLength: { value: 12, message: 'max 12 characters' }
                                })} />
                                {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
                            </div>
                            <div className="flex flex-col"><span>Confirm Password</span>
                                <input type="password" className="border border-white/50 h-10 w-full rounded-md" {...register('confirmPassword', {
                                    required: 'Password is required',
                                    validate: (value) => {
                                        if (value === watch('password')) {
                                            return true
                                        } else {
                                            return 'Password do not match'
                                        }
                                    }
                                })} />
                                {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>}
                            </div>
                            <div className="flex justify-center"><button className="border-white/50 w-full h-10 rounded-md bg-blue-500" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Creating Account...' : 'Sign Up'}</button></div>
                        </form>
                        <div className="flex gap-2"><span>Already have an Account?</span><NavLink to={'/login'} className={'text-blue-600 cursor-pointer'}>login</NavLink></div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Register