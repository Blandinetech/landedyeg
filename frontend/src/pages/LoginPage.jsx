import { Link, useNavigate } from 'react-router-dom';
import { useState} from 'react';
import BASE_URL from '../services/api';

import { useAuth } from '../context/AuthContext';

function LoginPage(){
    const [email , setEmail] = useState('')
    const [password , setPassword] = useState('')
    const [errors, setErrors] = useState({})
    const [isLoading, setIsLoading] = useState(false)

   const { setToken } = useAuth()
    

    const navigate = useNavigate()

    

     async function handleSubmit(event) {
        event.preventDefault()

        setErrors({})

        // frontend validation before sending to django
        const newErrors = {}

        if (!email.trim()) {
            newErrors.email = 'Email required'
        }
        if (!password.trim()) {
            newErrors.password = 'Password required'
        }
        
        if (Object.keys(newErrors).length > 0) {
                setErrors(newErrors)
                return
        }
        try {
            setIsLoading(true)
            const response = await fetch(`${BASE_URL}/auth/token/login/`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                email: email,
                password: password,
              }) 
            })
            const data = await response.json();
            if (response.ok) {
                setEmail('')
                setPassword('')
                setToken(data.auth_token)
                const profileResponse = await fetch(`${BASE_URL}/profile/`, {
                    headers: {
                        Authorization: `Token ${data.auth_token}`,
                    },
                })            
                
                const profileData = await profileResponse.json()

                if (profileData.length > 0) {
                    navigate('/dashboard')
                } else {
                    navigate('/form')
                } 
            } else {
                const errorMessages = Object.values(data).flat()
                setErrors({ general: errorMessages.join(' ') })
            }

        } catch (error) {
            console.log("catch executed")
            setErrors({ general: 'Network error. Please try again.' })
        } finally {
            // stops the loading state whether the request succeed of fail
            setIsLoading(false)
        }
        

    }

    return (
        <>
             <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
                <div className="card w-full bg-base-100 max-w-xl shadow-xl">
                    <div className="card-body">
                        <h1 className="text-3xl font-bold text-center">Welcome!</h1>
                        <p className="text-center text-gray-500">
                            Please login to your account.
                        </p>

                        {errors.general && 
                            <p className="text-red-500 text-center mt-4">
                                {errors.general}
                            </p>
                        }
                        <form className="space-y-4 mt-6"
                               onSubmit={handleSubmit}
                        >
                            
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

                            <div className="flex justify-end">
                                <button type="submit"
                                    disabled={isLoading} 
                                    className="btn btn-primary"
                                >
                                    {isLoading ? 'Logging in...' : 'Login'}
                                </button>
                            </div>

                        </form>
                        <div className="text-center mt-4">
                            <p>
                                Don't have an account?
                            </p>

                            <Link to="/register"
                                className="link link-primary">
                                Sign up
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
        
}
export default LoginPage