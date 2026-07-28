
import heroImage from '../assets/hero.png';
import { Link } from 'react-router-dom';
import { GoChecklist } from "react-icons/go";
import { RiTargetFill } from "react-icons/ri";
import { FaHome } from "react-icons/fa";
import { PiMapPinAreaFill } from "react-icons/pi";
import { LuHandshake } from "react-icons/lu";
import { FaUserCheck } from "react-icons/fa6";
function LandingPage(){
    return (
        <>
            <main>
                <section className='hero h-screen'
                style={{
                        backgroundImage: `url(${heroImage})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                >
                    <div className="hero-overlay bg-gradient-to-r from-black/30 via-black/10 to-transparent"></div>
                    <div className="hero-content text-left text-neutral-content max-w-7xl w-full justify-start px-16">
                        <div className="max-w-xl">
                            <h1 className="mb-5 text-5xl font-bold">
                                Don't figure out Edmonton alone. We already did!
                            </h1>
                            <p className="mb-8 text-lg">
                                Answer a few questions and receive a personalized settlement 
                                action plan tailored to your situation. No more guessing what to do next.
                            </p>
                            <div className="flex gap-4">
                                <Link to='/register' className='btn btn-primary btn-lg'>
                                    Start my settlement plan
                                </Link>
                                <Link to='/login' className='btn btn-outline btn-primary'>
                                    Welcome back
                                </Link>
                            </div>
                        </div>
                    </div>
                
                </section>
                <section className="steps-container py-16 px-8 text-center">
                    <h2 className="text-3xl font-bold mb-10">How it works</h2>
                    <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="card bg-base-100 shadow-xl">
                            <div className="card-body items-center text-center">
                                <h2 className="card-title">Tell us about yourself</h2>
                                <GoChecklist className='text-4xl text-primary mb-4'/>
                                <p>Answer 10 quick questions about your situation (takes 5 minutes)</p>
                            </div>
                        </div>
                        <div className="card bg-base-100 shadow-xl">
                            <div className="card-body items-center text-center">
                                <h2 className="card-title">Get your action plan</h2>
                                <RiTargetFill className='text-4xl text-primary mb-4'/>
                                <p>Receive a step-by-step action plan built specifically for you</p>
                            </div>
                        </div>
                        <div className="card bg-base-100 shadow-xl">
                            <div className="card-body items-center text-center">
                                <h2 className="card-title">Start settling</h2>
                                <FaHome className='text-4xl text-primary mb-4'/>
                                <p>Follow your plan and navigate Edmonton with confidence</p>
                            </div>
                
                        </div>
                    </div>
                </section>
                <section className='trust-section text-center py-16 px-8'>
                    <h2 className="text-3xl font-bold mb-10">Why LandedYeg ?</h2>
                    <p className="text-lg italic mb-6">
                        We experienced the confusion ourselves. That's why we created the guide we wish we had.
                    </p>
                    <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="card bg-base-100 shadow-xl">
                            <div className="card-body items-center text-center">
                                <PiMapPinAreaFill className='text-5xl text-primary mb-4'/>
                                <p>Edmonton focused</p>
                            </div>
                        </div>
                        <div className="card bg-base-100 shadow-xl">
                            <div className="card-body items-center text-center">
                                <FaUserCheck className='text-5xl text-primary mb-4'/>
                                <p>Personalized Action Plan</p>
                            </div>
                        </div>
                        <div className="card bg-base-100 shadow-xl">
                            <div className="card-body items-center text-center">
                                <LuHandshake className='text-5xl text-primary mb-4'/>
                                <p>Built by newcomers</p>
                            </div>
                
                        </div>
                    </div>
                    
                </section>
                <section className='cta-section text-center py-16 px-8 bg-base-200'>
                    <h2 className="text-3xl font-bold mb-10">Stop wondering what to do next.</h2>
                    <Link to='/register' className='btn btn-primary'>
                        Start my settlement plan
                    </Link>
                </section>
            </main>
            <footer className='text-center py-8 px-8 bg-neutral'>
                <p className="text-sm text-gray-300"> &copy; 2026 LandedYeg &mdash; Built by newcomers, for newcomers.</p>
                <p className="text-sm text-gray-300 ">All rights reserved</p>

            </footer>
            
        </>)
}
export default LandingPage