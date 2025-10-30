import { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

function DonationRequest(){
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        defaultValues: {
            full_name: '',
            mobile: '',
            email: '',
            state: '',
            city: '',
            blood_group: '',
            medical_condition: ''
        }
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');

    const onSubmit = async (formData) => {
        setLoading(true);
        setMessage('');
        setMessageType('');

        try {
            const userId = localStorage.getItem('userid');
            const token = localStorage.getItem('token');
            await axios.post(
                'https://blood-bank.veldev.com/Laravel-Blood-Bank/public/api/donationRequest',
                {
                    ...formData,
                    user_id: userId || ''
                },
                {
                    headers: {
                        ...(token ? { Authorization: `Bearer ${token}` } : {})
                    }
                }
            )

                setMessage('Donation request submitted successfully!');
                setMessageType('success');
                // Reset form
            reset();
        } catch (error) {
            const status = error?.response?.status;
            const msg = error?.response?.data?.message;
            if (status === 401 || status === 403) {
                setMessage('Authorization error. Please log in again.');
                setMessageType('error');
            } else {
                setMessage(msg || 'An error occurred while submitting the request');
                setMessageType('error');
            }
        } finally {
            setLoading(false);
        }
    };

    return <>
        <div className="heading-area">
            <h1 className="page-title">Donation Request</h1>
            <div className="action-area"></div>
        </div>

        <div className="container px-0">
            <div className="card">
                <div className="card-body">
                    {message && (
                        <div className={`alert ${messageType === 'success' ? 'alert-success' : 'alert-danger'}`} role="alert">
                            {message}
                        </div>
                    )}
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="container form-container">
                            <div className="row">
                                <div className="col-12">
                                    <div className="form-group">
                                        <label htmlFor="full_name">Full Name</label>
                                        <input type="text" id="full_name" className="form-control" placeholder="Full Name" {...register('full_name', { required: true })} />
                                        {errors.full_name && <small className="text-danger">Full name is required</small>}
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="mobile">Mobile Number</label>
                                        <input type="tel" id="mobile" className="form-control" placeholder="Mobile Number" {...register('mobile', { required: true })} />
                                        {errors.mobile && <small className="text-danger">Mobile is required</small>}
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="email">Email</label>
                                        <input type="email" id="email" className="form-control" placeholder="Email" {...register('email', { required: true })} />
                                        {errors.email && <small className="text-danger">Email is required</small>}
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="state">State</label>
                                        <input type="text" id="state" className="form-control" placeholder="State" {...register('state', { required: true })} />
                                        {errors.state && <small className="text-danger">State is required</small>}
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="city">City</label>
                                        <input type="text" id="city" className="form-control" placeholder="City" {...register('city', { required: true })} />
                                        {errors.city && <small className="text-danger">City is required</small>}
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="blood_group">Blood Group</label>
                                        <select id="blood_group" className="form-select" {...register('blood_group', { required: true })}>
                                            <option value="">-- Select Blood Group --</option>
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

                                <div className="col-12">
                                    <div className="form-group">
                                        <label htmlFor="medical_condition">Medical Condition Description</label>
                                        <textarea id="medical_condition" rows="3" placeholder="Medical Condition Description" className="form-control" {...register('medical_condition')} ></textarea>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <button type="submit" className="btn btn-red px-5 my-4" disabled={loading}>
                                        {loading ? 'Submitting...' : 'Submit'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </>
}
export default DonationRequest