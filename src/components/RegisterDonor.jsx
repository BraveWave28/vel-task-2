import React, { useState } from 'react'
import axios from 'axios'

function RegisterDonor(){
    const [submitting, setSubmitting] = useState(false)
    const [message, setMessage] = useState("")

    const onSubmit = async (e) => {
        e.preventDefault()
        setMessage("")
        setSubmitting(true)
        try{
            const form = e.currentTarget
            const formData = new FormData(form)
            const payload = {
                user_id: localStorage.getItem('userid') || '',
                full_name: formData.get('full_name') || '',
                gender: formData.get('gender') || '',
                dob: formData.get('dob') || '',
                blood_group: formData.get('blood_group') || '',
                mobile: formData.get('mobile') || '',
                email: formData.get('email') || '',
                state: formData.get('state') || '',
                district: formData.get('district') || '',
                city: formData.get('city') || '',
                donation_date: formData.get('donation_date') || '',
                preference: formData.get('preference') || '',
                donated_previously: formData.get('donated_previously') || '',
                agree_to_contact: formData.get('agree') ? 1 : 0,
            }

            const token = localStorage.getItem('token')
            const res = await axios.post('https://blood-bank.veldev.com/Laravel-Blood-Bank/public/api/registerDonar', payload, {
                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
            })
            const api = res?.data
            const response = api?.response || api
            if(response?.response === 'success' || response?.success){
                setMessage('Donor registered successfully')
                form.reset()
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
                    <form onSubmit={onSubmit}>
                        <div className="container form-container">
                            <div className="row">
                                <h6 className="my-3 w-100">Personal Details</h6>

                                <div className="col-lg-8">
                                    <div className="form-group">
                                        <label htmlFor="full_name">Full Name</label>
                                        <input type="text" name="full_name" id="full_name" className="form-control" placeholder="Full Name" />
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="form-group">
                                        <label htmlFor="gender">Gender</label>
                                        <select name="gender" id="gender" className="form-select">
                                            <option value="1">Male</option>
                                            <option value="2">Female</option>
                                            <option value="3">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="dob">Date of Birth</label>
                                        <input type="date" name="dob" id="dob" className="form-control" />
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="blood_group">Blood Group</label>
                                        <select name="blood_group" id="blood_group" className="form-select">
                                            <option value="A+">A+</option>
                                            <option value="A-">A-</option>
                                            <option value="B+">B+</option>
                                            <option value="B-">B-</option>
                                            <option value="O+">O+</option>
                                            <option value="O-">O-</option>
                                            <option value="AB+">AB+</option>
                                            <option value="AB-">AB-</option>
                                        </select>
                                    </div>
                                </div>

                                <h6 className="my-3 w-100">Contact Details</h6>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="mobile">Mobile Number</label>
                                        <input type="number" name="mobile" id="mobile" className="form-control" placeholder="Mobile Number" />
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="email">Email</label>
                                        <input type="email" name="email" id="email" className="form-control" placeholder="Email" />
                                    </div>
                                </div>

                                <h6 className="my-3 w-100">Location Details</h6>

                                <div className="col-lg-4">
                                    <div className="form-group">
                                        <label htmlFor="state">State</label>
                                        <input type="text" name="state" id="state" className="form-control" placeholder="State" />
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="form-group">
                                        <label htmlFor="district">District</label>
                                        <input type="text" name="district" id="district" className="form-control" placeholder="District" />
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="form-group">
                                        <label htmlFor="city">City</label>
                                        <input type="text" name="city" id="city" className="form-control" placeholder="City" />
                                    </div>
                                </div>

                                <h6 className="w-100 my-3">Donor Specific Information</h6>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="donation_date">Last Date of Donation</label>
                                        <input type="date" name="donation_date" id="donation_date" className="form-control" />
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="preference">Donation Preference</label>
                                        <select name="preference" id="preference" className="form-control">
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
                                                <input className="form-check-input" type="radio" name="donated_previously" id="donated_previously_1" value="1" />
                                                <label className="form-check-label" htmlFor="donated_previously_1">Yes</label>
                                            </div>
                                            <div className="form-check form-check-inline">
                                                <input className="form-check-input" type="radio" name="donated_previously" id="donated_previously_2" value="2" />
                                                <label className="form-check-label" htmlFor="donated_previously_2">No</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="form-group">
                                        <label>In the last six months have you had any of the following?</label>
                                        <div>
                                            <div className="form-check form-check-inline">
                                                <input className="form-check-input" type="radio" name="following" id="following_1" value="1" />
                                                <label className="form-check-label" htmlFor="following_1">Tattooing</label>
                                            </div>
                                            <div className="form-check form-check-inline">
                                                <input className="form-check-input" type="radio" name="following" id="following_2" value="2" />
                                                <label className="form-check-label" htmlFor="following_2">Piercing</label>
                                            </div>
                                            <div className="form-check form-check-inline">
                                                <input className="form-check-input" type="radio" name="following" id="following_3" value="3" />
                                                <label className="form-check-label" htmlFor="following_3">Dental extraction</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="form-check">
                                        <input className="form-check-input" type="checkbox" id="agree" />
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


