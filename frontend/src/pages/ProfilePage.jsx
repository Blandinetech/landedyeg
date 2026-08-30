import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BASE_URL from '../services/api';


const labels = {
    familySituationLabels: {
        single: 'Single, no dependents',
        couple: 'Couple, no dependents',
        family_with_kids: 'Family with kids',
    },
    englishLevelLabels: {
        beginner: 'I have little to no English',
        functional: 'I can have everyday conversations',
        fluent: 'I am fluent or native level',
    },
    primaryLanguageLabels: {
        english: 'English',
        french: 'French',
        other: 'Another language',
    },
    savingsLevelLabels: {
        low: 'Little to no savings',
        moderate: '3 to 6 months of living expenses',
        comfortable: 'More than 6 months of living expenses',
    },
    housingSituationLabels: {
        temporary_looking: 'Staying temporarily (friend/Airbnb) - looking for a place',
        family_member: 'Staying with family - not looking for a place yet',
        has_own_place: 'I already have my own apartment',
    },
    transportPlanLabels: {
        no_plan: "I don't have a transport plan yet",
        public_transit: 'I plan to use public transit (ETS)',
        want_car: 'I want to buy a car',
        has_car: 'I already have a car',
    },
    hasNetworkLabels: {
        no_network: "I don't know anyone in Edmonton",
        few_contacts: 'I know a few people',
        strong_network: 'I have a strong community here',
    },
    preferredSchoolTypeLabels: {
        english: 'English school',
        french: 'French school (Francophone)',
        french_immersion: 'French immersion',
        religious: 'Religious school',
    },
}


// Utility function used to format UserProfile boolean answer
function displayYesNo(value) {
    return value ? 'Yes' : 'No'
}

// Reusable component for one label/value row within the details section
function DetailsField({ label, value }) {
    return (
        <p className="mb-2">
            <span className="font-semibold">{label}: </span>
            {value}
        </p>
    )
}

// Read-only component for this MVP
function ProfilePage() {
    const [profile, setProfile] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [errors, setErrors] = useState({})
    const [activeProfileField, setActiveProfileField] = useState('family')

    const { token } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        async function fetchProfile() {
            setErrors({})

            try {
                const response = await fetch(`${BASE_URL}/profile/`, {
                    headers: {
                        Authorization: `Token ${token}`,
                    },
                })

                const data = await response.json()

                if (response.ok) {
                    if (data.length > 0) {
                        setProfile(data[0])
                    } else {
                        // if no profile, the user is directed to the form page
                        navigate('/form')
                    }
                } else {
                    const errorMessages = Object.values(data).flat()
                    setErrors({ general: errorMessages.join(' ') })
                }
            } catch (error) {
                setErrors({ general: 'Network error. Please try again.' })
            } finally {
                // stops the loading state whether the request succeed or fail
                setIsLoading(false)
            }
        }

        fetchProfile()
    }, [])


    // Profile section fields
    const profileFields = [
        { key: 'family', label: 'Family' },
        { key: 'employment', label: 'Employment' },
        { key: 'housing', label: 'Housing' },
        { key: 'transport', label: 'Transport' },
        { key: 'community', label: 'Community' },
    ]

    
    return (
        <>
            {errors.general && (
                <p className="text-red-500 text-center mt-4">{errors.general}</p>
            )}

            {isLoading && <p className="text-center mt-10">Loading...</p>}

            {!isLoading && profile && (
                <div className="flex min-h-screen bg-base-200">
                    
                    {/* Profile section */}
                    <div className="flex flex-col gap-2 p-4 w-1/4 border-r border-base-300">
                        <h2 className="text-xl font-bold mb-4">Profile</h2>
                        {profileFields.map((section) => (
                            <button
                                key={section.key}
                                className={`btn ${
                                    activeProfileField === section.key ? 'btn-primary' : 'btn-ghost'
                                }`}
                                onClick={() => setActiveProfileField(section.key)}
                            >
                                {section.label}
                            </button>
                        ))}
                    </div>

                    {/* Details section */}
                    <div className="flex-1 p-6">
                        <h2 className="text-xl font-bold mb-4">Details</h2>
                        <div className="card bg-base-100 shadow-xl max-w-xl">
                            <div className="card-body">

                                {activeProfileField === 'family' && (
                                    <>
                                        <h2 className="card-title mb-4">Family</h2>
                                        <DetailsField
                                            label="Family situation"
                                            value={labels.familySituationLabels[profile.family_situation]}
                                        />
                                        <DetailsField
                                            label="Primary language"
                                            value={labels.primaryLanguageLabels[profile.primary_language]}
                                        />
                                        <DetailsField
                                            label="English level"
                                            value={labels.englishLevelLabels[profile.english_level]}
                                        />
                                        {profile.family_situation === 'family_with_kids' && (
                                            <DetailsField
                                                label="Preferred school type"
                                                value={labels.preferredSchoolTypeLabels[profile.preferred_school_type]}
                                            />
                                        )}
                                    </>
                                )}

                                {activeProfileField === 'employment' && (
                                    <>
                                        <h2 className="card-title mb-4">Employment</h2>
                                        <DetailsField label="Has job offer" value={displayYesNo(profile.has_job_offer)} />
                                        <DetailsField label="Needs survival job" value={displayYesNo(profile.needs_survival_job)} />
                                        <DetailsField
                                            label="Needs credential recognition"
                                            value={displayYesNo(profile.needs_credential_recognition)}
                                        />
                                        <DetailsField label="Needs resume help" value={displayYesNo(profile.needs_resume_help)} />
                                        <DetailsField
                                            label="Wants to return to school"
                                            value={displayYesNo(profile.wants_to_return_to_school)}
                                        />
                                    </>
                                )}

                                {activeProfileField === 'housing' && (
                                    <>
                                        <h2 className="card-title mb-4">Housing</h2>
                                        <DetailsField
                                            label="Housing situation"
                                            value={labels.housingSituationLabels[profile.housing_situation]}
                                        />
                                        <DetailsField label="Needs furniture" value={displayYesNo(profile.needs_furniture)} />
                                        <DetailsField
                                            label="Savings level"
                                            value={labels.savingsLevelLabels[profile.savings_level]}
                                        />
                                    </>
                                )}

                                {activeProfileField === 'transport' && (
                                    <>
                                        <h2 className="card-title mb-4">Transport</h2>
                                        <DetailsField
                                            label="Transport plan"
                                            value={labels.transportPlanLabels[profile.transport_plan]}
                                        />
                                    </>
                                )}

                                {activeProfileField === 'community' && (
                                    <>
                                        <h2 className="card-title mb-4">Community</h2>
                                        <DetailsField
                                            label="Network situation"
                                            value={labels.hasNetworkLabels[profile.has_network]}
                                        />
                                    </>
                                )}

                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default ProfilePage
