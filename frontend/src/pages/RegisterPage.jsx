import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import BASE_URL from '../services/api';


function RegisterPage(){

    const [firstname , setFirstname] = useState('')
    const [lastname , setLastname] = useState('')
    const [email , setEmail] = useState('')
    const [password , setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [errors, setErrors] = useState({})
    const [isLoading, setIsLoading] = useState(false)
    
    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault()

        setErrors({})

        // frontend validation before sending to django
        const newErrors = {}

        if (!firstname.trim()) {
            newErrors.firstname = 'First name required'
        }
        if (!lastname.trim()) {
            newErrors.lastname = 'Last name required'
        }
        if (!email.trim()) {
            newErrors.email = 'Email required'
        }
        if (!password.trim()) {
            newErrors.password = 'Password required'
        }else if (password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters'
        }
        if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match'
        }

        
        if (Object.keys(newErrors).length > 0) {
                setErrors(newErrors)
                return
        }
        try {
            setIsLoading(true)
            const response = await fetch(`${BASE_URL}/auth/users/`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                first_name: firstname,
                last_name: lastname,
                email: email,
                password: password,
                re_password: confirmPassword
              }) 
            })
            const data = await response.json();
            if (response.ok) {
                setFirstname('')
                setLastname('')
                setEmail('')
                setPassword('')
                setConfirmPassword('')
                navigate('/login')
            } else {
                const errorMessages = Object.values(data).flat()
                setErrors({ general: errorMessages.join(' ') })
            }
        } catch (error) {
            setErrors({ general: 'Network error. Please try again.' })
        } finally {
            // stops the loading state whether the request succeed of fail
            setIsLoading(false)
        }
        

    }


    return (
        <>
            {errors.general && <p className="text-red-500 text-center mb-4">{errors.general}</p>}
            
            <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
                <div className="card w-full bg-base-100 max-w-xl shadow-xl">
                    <div className="card-body">
                        <h1 className="text-3xl font-bold text-center">Create your account</h1>
                        <p className="text-center text-gray-500">
                            Start your personalized settlement journey
                        </p>
                        <form className="space-y-4 mt-6"
                                onSubmit={handleSubmit}
                        >
                            <div className="flex flex-col">
                                <label className="label mb-2">
                                    <span className="label-text">
                                        First name
                                    </span>
                                </label>

                                <input
                                    type="text"
                                    className="input input-bordered"
                                    value={firstname}
                                    onChange={(e) => setFirstname(e.target.value)}
                                />
                                {errors.firstname && 
                                    <p className="text-red-500 text-sm mt-1">{errors.firstname}</p>
                                }
                            </div>
                            <div className="flex flex-col">
                                <label className="label">
                                    <span className="label-text">
                                        Last name
                                    </span>
                                </label>

                                <input type="text"
                                    className="input input-bordered"
                                    value={lastname}
                                    onChange={(e) => setLastname(e.target.value)}
                                />
                                {errors.lastname && 
                                    <p className="text-red-500 text-sm mt-1">{errors.lastname}</p>
                                }
                            </div>
                            <div className="flex flex-col">
                                <label className="label">
                                    <span className="label-text">
                                        Email
                                    </span>
                                </label>

                                <input type="email"
                                    className="input input-bordered"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}

                                />
                                {errors.email && 
                                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                                }
                            </div>
                            <div className="flex flex-col">
                                <label className="label">
                                    <span className="label-text">
                                        Password
                                    </span>
                                </label>

                                <input type="password"
                                    className="input input-bordered"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                {errors.password && 
                                    <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                                }
                            </div>
                            <div className="flex flex-col">
                                <label className="label">
                                    <span className="label-text">
                                        Confirm password
                                    </span>
                                </label>

                                <input type="password"
                                    className="input input-bordered"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                                {errors.confirmPassword && 
                                    <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
                                }
                            </div>

                            <div className="flex justify-end">
                                <button type="submit"
                                    disabled={isLoading} 
                                    className="btn btn-primary"
                                >
                                    {isLoading ? 'Creating account...' : 'Create my account'}
                                </button>
                            </div>

                        </form>
                        <div className="text-center mt-4">
                            <p>
                                Already have an account?
                            </p>

                            <Link to="/login"
                                className="link link-primary">
                                Log in
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
            
        </>

    )
}
export default RegisterPage