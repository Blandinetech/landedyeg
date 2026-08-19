import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import BASE_URL from '../services/api';

import { useAuth } from '../context/AuthContext';



function FormPage(){
    const [formData, setFormData] = useState({
        has_job_offer: false,
        needs_furniture: false,
        needs_credential_recognition: false,
        needs_survival_job: false,
        needs_resume_help: false,
        wants_to_return_to_school: false,
    })

    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    
    const navigate = useNavigate()

    const { token } = useAuth()

    async function handleSubmit(event) {
        event.preventDefault()
        setErrors({})

        // frontend validation before sending to django
        const newErrors = {}

        const requiredFields = [
            'family_situation',
            'english_level',
            'primary_language',
            'savings_level',
            'housing_situation',
            'transport_plan',
            'has_network',
        ]

        requiredFields.forEach((field) => {
            if (!formData[field]) {
                newErrors[field] = 'This field is required'
            }
        })

        if (
            formData.family_situation === 'family_with_kids' &&
            !formData.preferred_school_type
        ) {
            newErrors.preferred_school_type = 'Please select a school type'
        }


        if (Object.keys(newErrors).length > 0) {
                setErrors(newErrors)
                return
        }

        
        try {
            setIsSubmitting(true)
            
            const response = await fetch(`${BASE_URL}/profile/`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Token ${token}`,
              },
              body: JSON.stringify(formData) 
            })
            const data = await response.json();
            if (response.ok) {
                setFormData({})
                navigate('/dashboard')
            } else {
                
                const errorMessages = Object.values(data).flat()
                setErrors({ general: errorMessages.join(' ') })
            }

        }  catch (error) {
            setErrors({ general: 'Network error. Please try again.' })
        } finally {
            // stops the submitting state whether the request succeed of fail
            setIsSubmitting(false)
        }
 


    }





    return (
        <>
            {errors.general && <p className="text-red-500 text-center mb-4">{errors.general}</p>}
            
            <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
                <div className="card w-full bg-base-100 max-w-xl shadow-xl">
                    <div className="card-body">
                        <h1 className="text-3xl font-bold text-center">Fill the form to get your personalized settlement plan</h1>
                        <p className="text-center text-gray-500">
                            Your settlement journey has started!
                        </p>
                        <div className="alert alert-warning mb-4">
                            <span>
                                Please review your answers carefully before submitting.
                                we'll use your answers to build your plan and you won't be able to change them here.
                            </span>
                        </div>
                        <form className="space-y-4 mt-6"
                                onSubmit={handleSubmit}
                        >
                            <div className="flex flex-col">
                                <label className="label mb-2" htmlFor="family_situation">
                                    <span className="label-text">
                                        Family situation
                                    </span>
                                </label>
                                <select 
                                    id="family_situation" 
                                    className="select select-bordered"
                                    value={formData.family_situation || ''}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        family_situation: e.target.value
                                    })}
                                    >
                                    <option value="">Select your family situation</option>
                                    <option value="single">Single, no dependents</option>
                                    <option value="couple">Couple, no dependents</option>
                                    <option value="family_with_kids">Family with kids</option>
                                </select>
                                {errors.family_situation && 
                                    <p className="text-red-500 text-sm mt-1">{errors.family_situation}</p>
                                }


                               
                            </div>
                            <div className="flex flex-col">
                                <label className="label mb-2" htmlFor="english_level">
                                    <span className="label-text">
                                        English level
                                    </span>
                                </label>
                                <select 
                                    id="english_level" 
                                    className="select select-bordered"
                                    value={formData.english_level || ''}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        english_level: e.target.value
                                    })}
                                    >
                                    <option value="">Select your english level</option>
                                    <option value="beginner">I have little to no English</option>
                                    <option value="functional">I can have everyday conversations</option>
                                    <option value="fluent">I am fluent or native level</option>
                                </select>
                                {errors.english_level && 
                                    <p className="text-red-500 text-sm mt-1">{errors.english_level}</p>
                                }

                            </div>
                            <div className="flex flex-col">
                                <label className="label mb-2" htmlFor="primary_language">
                                    <span className="label-text">
                                        Primary language
                                    </span>
                                </label>
                                <select 
                                    id="primary_language" 
                                    className="select select-bordered"
                                    value={formData.primary_language || ''}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        primary_language: e.target.value
                                    })}
                                    >
                                    <option value="">Select your primary language</option>
                                    <option value="english">English</option>
                                    <option value="french">French</option>
                                    <option value="other">Another language</option>
                                </select>
                                {errors.primary_language && 
                                    <p className="text-red-500 text-sm mt-1">{errors.primary_language}</p>
                                }
                                
                            </div>
                            <div className="flex items-center gap-3">
                                <label htmlFor="has_job_offer" className="label">
                                    I already have a job offer
                                </label>
                                <input
                                    id="has_job_offer"
                                    type="checkbox"
                                    checked={formData.has_job_offer || false}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        has_job_offer: e.target.checked
                                    })}
                                />
                                
                                
                            </div>
                             <div className="flex flex-col">
                                <label className="label mb-2" htmlFor="savings_level">
                                    <span className="label-text">
                                        Savings level
                                    </span>
                                </label>
                                <select 
                                    id="savings_level" 
                                    className="select select-bordered"
                                    value={formData.savings_level || ''}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        savings_level: e.target.value
                                    })}
                                    >
                                    <option value="">Select your savings level</option>
                                    <option value="low">Little to no savings</option>
                                    <option value="moderate">3 to 6 months of living expenses</option>
                                    <option value="comfortable">More than 6 months of living expenses</option>
                                </select>
                                {errors.savings_level && 
                                    <p className="text-red-500 text-sm mt-1">{errors.savings_level}</p>
                                }
                                
                            </div>
                            <div className="flex flex-col">
                                <label className="label mb-2" htmlFor="housing_situation">
                                    <span className="label-text">
                                        Housing situation
                                    </span>
                                </label>
                                <select 
                                    id="housing_situation" 
                                    className="select select-bordered"
                                    value={formData.housing_situation || ''}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        housing_situation: e.target.value
                                    })}
                                    >
                                    <option value="">Select your housing situation</option>
                                    <option value="temporary_looking">Staying temporarily (friend/Airbnb) - looking for a place</option>
                                    <option value="family_member">Staying with family - not looking for a place yet</option>
                                    <option value="has_own_place">I already have my own apartment</option>
                                </select>
                                {errors.housing_situation && 
                                    <p className="text-red-500 text-sm mt-1">{errors.housing_situation}</p>
                                }
                                
                            </div>
                            <div className="flex items-center gap-3">
                                <label htmlFor="needs_furniture" className="label">
                                    I need furnitures for my house
                                </label>
                                <input
                                    id="needs_furniture"
                                    type="checkbox"
                                    checked={formData.needs_furniture || false}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        needs_furniture: e.target.checked
                                    })}
                                />
                                
                                
                            </div>
                            <div className="flex flex-col">
                                <label className="label mb-2" htmlFor="transport_plan">
                                    <span className="label-text">
                                        Transportation plan
                                    </span>
                                </label>
                                <select 
                                    id="transport_plan" 
                                    className="select select-bordered"
                                    value={formData.transport_plan || ''}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        transport_plan: e.target.value
                                    })}
                                    >
                                    <option value="">Select your transportation plan</option>
                                    <option value="no_plan">I don't have a transport plan yet</option>
                                    <option value="public_transit">I plan to use public transit (ETS)</option>
                                    <option value="want_car">I want to buy a car</option>
                                    <option value="has_car">I already have a car</option>
                                </select>
                                {errors.transport_plan && 
                                    <p className="text-red-500 text-sm mt-1">{errors.transport_plan}</p>
                                }
                                
                            </div>
                            <div className="flex flex-col">
                                <label htmlFor="has_network" className="label">
                                    Network situation
                                </label>
                                 <select 
                                    id="has_network" 
                                    className="select select-bordered"
                                    value={formData.has_network || ''}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        has_network: e.target.value
                                    })}
                                    >
                                    <option value="">Select one option</option>
                                    <option value="no_network">I don't know anyone in Edmonton</option>
                                    <option value="few_contacts">I know a few people</option>
                                    <option value="strong_network">I have a strong community here</option>
                                </select>
                                {errors.has_network && 
                                    <p className="text-red-500 text-sm mt-1">{errors.has_network}</p>
                                }
                                
                                
                            </div>
                            <div className="flex items-center gap-3">
                                <label htmlFor="needs_credential_recognition" className="label">
                                    I need credential recognition
                                </label>
                                <input
                                    id="needs_credential_recognition"
                                    type="checkbox"
                                    checked={formData.needs_credential_recognition || false}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        needs_credential_recognition: e.target.checked
                                    })}
                                />
                               
                                
                            </div>
                            <div className="flex items-center gap-3">
                                <label htmlFor="needs_survival_job" className="label">
                                    I need a survival job
                                </label>
                                <input
                                    id="needs_survival_job"
                                    type="checkbox"
                                    checked={formData.needs_survival_job || false}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        needs_survival_job: e.target.checked
                                    })}
                                />
                                
                                
                            </div>
                            <div className="flex items-center gap-3">
                                <label htmlFor="needs_resume_help" className="label">
                                    I need assistance to build my resume
                                </label>
                                <input
                                    id="needs_resume_help"
                                    type="checkbox"
                                    checked={formData.needs_resume_help || false}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        needs_resume_help: e.target.checked
                                    })}
                                />
                                
                                
                            </div>
                            <div className="flex items-center gap-3">
                                <label htmlFor="wants_to_return_to_school" className="label">
                                    I want to return to school
                                </label>
                                <input
                                    id="wants_to_return_to_school"
                                    type="checkbox"
                                    checked={formData.wants_to_return_to_school || false}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        wants_to_return_to_school: e.target.checked
                                    })}
                                />

                            </div>
                            {formData.family_situation ==='family_with_kids' && 
                            <div className="flex flex-col">
                                <label className="label mb-2" htmlFor="preferred_school_type">
                                    <span className="label-text">
                                        Preferred school type
                                    </span>
                                </label>
                                <select 
                                    id="preferred_school_type" 
                                    className="select select-bordered"
                                    value={formData.preferred_school_type || ''}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        preferred_school_type: e.target.value
                                    })}
                                    >
                                    <option value="">Select your preferred school type</option>
                                    <option value="english">English school</option>
                                    <option value="french">French school (Francophone)</option>
                                    <option value="french_immersion">French immersion</option>
                                    <option value="religious">Religious school</option>
                                </select>
                                {errors.preferred_school_type && 
                                    <p className="text-red-500 text-sm mt-1">{errors.preferred_school_type}</p>
                                }
                                
                            </div> }

                            <p className="text-sm text-gray-500 text-center mt-2">
                                Once submitted, your answers cannot be changed. Make sure everything is accurate.
                            </p>
                            <div className="flex justify-end">
                                <button type="submit"
                                    disabled={isSubmitting} 
                                    className="btn btn-primary"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit'}
                                </button>
                            </div>
                            
                           
                        </form>
                    </div>
                </div>

            </div>
            
            
        </> 
    )

}
export default FormPage