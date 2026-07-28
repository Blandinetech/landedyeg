import { Link } from 'react-router-dom';
import { useState } from 'react';

function RegisterPage(){
    const [firstname , setFirstname] = useState('');
    const [lastname , setLastname] = useState('');
    const [email , setEmail] = useState('');
    const [password , setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('')

    function handleSubmit(event) {
        event.preventDefault();
        console.log({
            firstname,
            lastname,
            email,
            password,
            confirmPassword
    });

    }


    return (
        <>
            
            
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
                            </div>

                            <div className="flex justify-end">
                                <button type="submit" 
                                    className="btn btn-primary"
                                >
                                    Create my account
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