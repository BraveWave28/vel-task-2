import React, { useEffect, useState } from 'react'
import{useForm} from 'react-hook-form'
import {Navigate, useNavigate} from "react-router-dom"
import axios from 'axios'

import "../assets/css/main.css";
import "../assets/css/auth.css";

function SignUp() {

  const {register, handleSubmit, formState:{errors}} = useForm();  
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const navigate=useNavigate();

   const handleClick=()=>{
        navigate("/");
    }

  useEffect(() => {
    document.body.classList.add('auth-body');
    return () => {
      document.body.classList.remove('auth-body');
    };
  }, []);

  const onSubmit = async (data) => {
    setServerError("");
    setSubmitting(true);
    try {
      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        city: data.city,
        address: data.address,
        gender: data.gender,
        user_type: data.user_type,
      };
      const res = await axios.post('https://blood-bank.veldev.com/Laravel-Blood-Bank/public/api/registerApplicationUser', payload);
      const api = res?.data;
      const response = api?.response;
      if (response?.response === 'success') {
        navigate('/');
      } else {
        setServerError(api?.error?.message || response?.message || 'Registration failed');
      }
    } catch (e) {
      setServerError('Registration error');
      console.log('Registration error', e);
    } finally {
      setSubmitting(false);
    }
  };

  return <>
    <div>
        <div className="auth-wrapper">
        <div className="card auth-card">
            <div className="card-body">
                <div className="auth-header">
                    <h2 className="card-title">Sign up</h2>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="auth-form">
                        <div className="row">
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="name">Name</label>
                                    <input type="text" {...register('name',{required:"Please provide name"})} className="form-control" placeholder="Name"/>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label>Gender</label>
                                    <select className="form-select" {...register('gender',{required:"Please provide gender"})}>
                                        <option value="">-- Select Gender --</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input type="email" {...register("email",{required:"Please provide email"})} name="email" id="email" className="form-control" placeholder="Email"/>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="phone">Contact Number</label>
                                    <input type="text" id="phone" {...register('phone',{required:"Please provide number"})} className="form-control" placeholder="Phone"/>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="user_type">User Type</label>
                                    <select id="user_type" className="form-select" {...register('user_type',{required:"Please select user type"})}>
                                        <option value="">-- Select User Type --</option>
                                        <option value="0">User</option>
                                        <option value="1">Donor</option>
                                    </select>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="city">City</label>
                                    <input type="text"{...register('city',{required:"Please provide city"})} className="form-control" placeholder="City"/>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="address">Address</label>
                                    <input type="text"{...register('address',{required:"Please provide address"})}  className="form-control" placeholder="Address"/>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="password">Password</label>
                                    <input type="password" {...register("password",{required:"Please provide password"})}  className="form-control" placeholder="Password"/>
                                </div>
                            </div>
                        </div>
                        <div className="form-action-area">
                            <button variant="danger" type="submit" className="btn btn-danger container-lg" disabled={submitting}>
                                {submitting ? 'Signing up...' : 'Sign up'}
                            </button>
                        </div>
                        {serverError ? <p className="text-danger mt-2">{serverError}</p> : null}
                    </div>
                </form>

                <div className="auth-bottom-area">
                    <button onClick={handleClick} className="btn btn-link">Already have an account? </button>
                </div>
            </div>
        </div>
    </div>
    </div>
    

    </>
  
}

export default SignUp
