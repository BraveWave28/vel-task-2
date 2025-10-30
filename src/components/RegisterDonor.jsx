import React, { useState } from 'react'
import axios from 'axios'
import { useForm } from 'react-hook-form'

function RegisterDonor(){
    const [submitting, setSubmitting] = useState(false)
    const [message, setMessage] = useState("")
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        defaultValues: {
            full_name: '',
            gender: '1',
            dob: '',
            blood_group: 'A+',
            mobile: '',
            email: '',
            state: '',
            district: '',
            city: '',
            donation_date: '',
            preference: '',
            donated_previously: '',
            agree: false,
            following: ''
        }
    })


    const onSubmit = async (data) => {
        setMessage("") 
        setSubmitting(true)
        try{
            const payload = {
                user_id: localStorage.getItem('userid') || '',
                ...data,
                agree_to_contact: data.agree ? 1 : 0,
            }

            const token = localStorage.getItem('token')
            const res = await axios.post(`${import.meta.env.VITE_REACT_VEL_API_BASE_URL}/registerDonar`, payload, {
                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
            })
            const api = res?.data
            const response = api?.response || api
            if(response?.response === 'success' || response?.success){ 
                setMessage('Donor registered successfully')
                reset()
            }else{
                setMessage(response?.message || api?.error?.message || 'Registration failed')
            }
        }catch(err){
            console.log('Register donor error', err)
            setMessage('Registration error')
        }finally{
            setSubmitting(false)
        }
    }

    return <>
        <div className="heading-area">
            <h1 className="page-title">Register as a Donor</h1>
            <div className="action-area"></div>
        </div>

        <div className="container px-0">
            <div className="card">
                <div className="card-body">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="container form-container">
                            <div className="row">
                                <h6 className="my-3 w-100">Personal Details</h6>

                                <div className="col-lg-8">
                                    <div className="form-group">
                                        <label htmlFor="full_name">Full Name</label>
                                        <input type="text" id="full_name" className="form-control" placeholder="Full Name" {...register('full_name', { required: true })} />
                                        {errors.full_name && <small className="text-danger">Full name is required</small>}
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="form-group">
                                        <label htmlFor="gender">Gender</label>
                                        <select id="gender" className="form-select" {...register('gender', { required: true })}>
                                            <option value="1">Male</option>
                                            <option value="2">Female</option>
                                            <option value="3">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="dob">Date of Birth</label>
                                        <input type="date" id="dob" className="form-control" {...register('dob', { required: true })} />
                                        {errors.dob && <small className="text-danger">DOB is required</small>}
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="blood_group">Blood Group</label>
                                        <select id="blood_group" className="form-select" {...register('blood_group', { required: true })}>
                                            <option value="A+">A+</option>
                                            <option value="A-">A-</option>
                                            <option value="B+">B+</option>
                                            <option value="B-">B-</option>
                                            <option value="O+">O+</option>
                                            <option value="O-">O-</option>
                                            <option value="AB+">AB+</option>
                                            <option value="AB-">AB-</option>
                                        </select>
                                        {errors.blood_group && <small className="text-danger">Blood group is required</small>}
                                    </div>
                                </div>

                                <h6 className="my-3 w-100">Contact Details</h6>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="mobile">Mobile Number</label>
                                        <input type="number" id="mobile" className="form-control" placeholder="Mobile Number" {...register('mobile', { required: true, pattern:{value:/^\+?[1-9][0-9]{7,14}$/,message:"Phone number format wrong"} })} />
                                        {errors.mobile && <small className="text-danger">Mobile is required</small>}
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="email">Email</label>
                                        <input type="email" id="email" className="form-control" placeholder="Email" {...register('email', { required: true , pattern:{value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i ,message:"Email format wrong"} })} />
                                        {errors.email && <small className="text-danger">{errors.email.message}</small>}
                                    </div>
                                </div>

                                <h6 className="my-3 w-100">Location Details</h6>

                                <div className="col-lg-4">
                                    <div className="form-group">
                                        <label htmlFor="state">State</label>
                                        <input type="text" id="state" className="form-control" placeholder="State" {...register('state', { required: true })} />
                                        {errors.state && <small className="text-danger">State is required</small>}
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="form-group">
                                        <label htmlFor="district">District</label>
                                        <input type="text" id="district" className="form-control" placeholder="District" {...register('district', { required: true })} />
                                        {errors.district && <small className="text-danger">District is required</small>}
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="form-group">
                                        <label htmlFor="city">City</label>
                                        <input type="text" id="city" className="form-control" placeholder="City" {...register('city', { required: true })} />
                                        {errors.city && <small className="text-danger">City is required</small>}
                                    </div>
                                </div>

                                <h6 className="w-100 my-3">Donor Specific Information</h6>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="donation_date">Last Date of Donation</label>
                                        <input type="date" id="donation_date" className="form-control" {...register('donation_date')} />
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="preference">Donation Preference</label>
                                        <select id="preference" className="form-control" {...register('preference')}>
                                            <option value="">Select Donation preference</option>
                                            <option value="Preference1">Preference1</option>
                                            <option value="Preference2">Preference2</option>
                                            <option value="Preference3">Preference3</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="form-group">
                                        <label>Have you donated previously</label>
                                        <div>
                                            <div className="form-check form-check-inline">
                                                <input className="form-check-input" type="radio" id="donated_previously_1" value="1" {...register('donated_previously', { required: true })} />
                                                <label className="form-check-label" htmlFor="donated_previously_1">Yes</label>
                                            </div>
                                            <div className="form-check form-check-inline">
                                                <input className="form-check-input" type="radio" id="donated_previously_2" value="2" {...register('donated_previously', { required: true })} />
                                                <label className="form-check-label" htmlFor="donated_previously_2">No</label>
                                            </div>
                                            {errors.donated_previously && <div><small className="text-danger">Please choose an option</small></div>}
                                        </div>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="form-group">
                                        <label>In the last six months have you had any of the following?</label>
                                        <div>
                                            <div className="form-check form-check-inline">
                                                <input className="form-check-input" type="radio" id="following_1" value="1" {...register('following')} />
                                                <label className="form-check-label" htmlFor="following_1">Tattooing</label>
                                            </div>
                                            <div className="form-check form-check-inline">
                                                <input className="form-check-input" type="radio" id="following_2" value="2" {...register('following')} />
                                                <label className="form-check-label" htmlFor="following_2">Piercing</label>
                                            </div>
                                            <div className="form-check form-check-inline">
                                                <input className="form-check-input" type="radio" id="following_3" value="3" {...register('following')} />
                                                <label className="form-check-label" htmlFor="following_3">Dental extraction</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="form-check">
                                        <input className="form-check-input" type="checkbox" id="agree" {...register('agree')} />
                                        <label className="form-check-label" htmlFor="agree">I agree to be contacted by blood banks, SBTCs and NBTC</label>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <button className="btn btn-red px-5 my-4" type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</button>
                                    {message ? <span className="ms-3">{message}</span> : null}
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </>
}

export default RegisterDonor


