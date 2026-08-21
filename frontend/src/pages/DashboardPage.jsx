import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import BASE_URL from '../services/api';

function DashboardPage(){

    const [actionPlan, setActionPlan] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [errors, setErrors] = useState({})

    const { token } = useAuth()

    const phaseLabels = {
        first_72_hours: 'First 72 Hours',
        week_1_2: 'Week 1-2',
        week_2_4: 'Week 2-4',
        month_1_6: 'Month 1-6',
    }

    useEffect(() => {
        async function fetchActionPlan() {
            setErrors({})
            
            try {
                
                const ActionPlanResponse = await fetch(`${BASE_URL}/action-plan/`, {
                    headers: {
                        Authorization: `Token ${token}`,
                    },
                })            
                
                const ActionPlanData = await ActionPlanResponse.json()

                if(ActionPlanResponse.ok) {
                    if (ActionPlanData.length > 0) {
                        setActionPlan(ActionPlanData[0])
                    } 

                } else {
                    const errorMessages = Object.values(ActionPlanData).flat()
                    setErrors({ general: errorMessages.join(' ') })
                }

               
            } catch (error) {
                setErrors({ general: 'Network error. Please try again.' })
            } finally {
                // stops the loading state whether the request succeed or fail
                setIsLoading(false)

                }
        }

        fetchActionPlan()

        
    }, [])

    async function handleTogleStep(stepId, newCompletedValue) {
        setErrors({})

        const previousActionPlan = actionPlan

        const updatedPhases = actionPlan.phases.map((phase) => {
            return {
                ...phase,
                steps: phase.steps.map((step) => {
                    if (step.id === stepId) {
                        return {
                            ...step, completed: newCompletedValue
                        }
                    }
                    return step
                })

            }
        })

        setActionPlan({...actionPlan, phases: updatedPhases})
            
        try {
           const response = await fetch(`${BASE_URL}/steps/${stepId}/`, {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Token ${token}`,
              },
              body: JSON.stringify({
                completed: newCompletedValue
              }) 
            })
            const data = await response.json()
            if (response.ok) {
            } else {
                // rollback if the server reject the request
                setActionPlan(previousActionPlan)
                setErrors({ general: 'Sorry, your step could not be marked as completed. Try again later.'})
            }
            
        } catch (error) {
            // rollback in case of network errors
            setActionPlan(previousActionPlan)
            setErrors({ general: 'Sorry, your step could not be marked as completed. Try again later.' })
        }
    }

    return (
        <>
            {errors.general && <p className="text-red-500 text-center mt-4">{errors.general}</p>}
            {isLoading && <p>Loading...</p>}

            {!isLoading && !actionPlan && (
                <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
                    <div className="card w-full bg-base-100 max-w-xl shadow-xl">
                        <div className="card-body">
                            <h1 className="text-3xl font-bold text-center">
                                Welcome! Let's build your settlement plan.
                            </h1>
                            <p>To get your settlement plan, click on the button below</p>
                            <div className="flex justify-end">
                                <Link to="/form"
                                className="btn btn-primary">
                                Fill your profile
                            </Link>
                            </div>
                        </div>

                    </div>
                </div>
            )}
            {!isLoading && actionPlan &&(
                <div className="min-h-screen bg-base-200 px-4 py-8">
                    <h1 className="text-3xl font-bold text-center mb-6">Your Settlement Plan</h1>
        
                    <div className="max-w-2xl mx-auto space-y-4">
                        {actionPlan.phases.map((phase) => (
                            <div key={phase.id} tabIndex={0} className="collapse collapse-arrow bg-base-100 border-base-300 border">
                                <div className="collapse-title font-semibold">
                                    {phaseLabels[phase.phase_name]}
                                </div>
                                <div className="collapse-content text-sm">
                                   {phase.steps.map((step) => (
                                        <div key={step.id} className="mb-4 pb-4 border-b last:border-0">
                                            <h3 className="font-semibold">{step.title}</h3>
                                            <p className="text-gray-600">{step.description}</p>
                                            {step.tip && (
                                                <div className="alert alert-info mt-2 text-xs">
                                                    {step.tip}
                                                </div>
                                            )}
                                            {step.link && (
                                                <a href={step.link} target="_blank" rel="noopener noreferrer" className="link link-primary text-xs">
                                                    Learn more 
                                                </a>
                                            )}
                                            <div className="flex items-center gap-3">
                                                <label htmlFor={`step-${step.id}`} className="label">
                                                    Mark as Completed
                                                </label>
                                                <input
                                                    id={`step-${step.id}`}
                                                    type="checkbox"
                                                    checked= {step.completed || false}
                                                    onChange={(e) => handleTogleStep(step.id, e.target.checked)}
                                                    
                                                    
                                                />
                               
                                
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
           

        </>

    )
    
}
export default DashboardPage