import React, { useState } from 'react'
import{useForm} from 'react-hook-form'
import {Navigate, useNavigate} from "react-router-dom"
import axios from 'axios'

import "../assets/css/main.css";
import "../assets/css/auth.css";
import styles from './SignUp.module.css';
import toast from 'react-hot-toast';

function SignUp() {

    const handelGenderChange=(e)=>{
        if(e.target==="male"){
            {errors.gender && <small className="text-danger">{"no male"}</small>}
            toast.error("no male");
        }
    }

  const {register, handleSubmit, formState:{errors}} = useForm({
    defaultValues: {
        name: null,
        email: null,
        password: null,
        phone: null,
        city: null,
        address: null,
        gender: null,
        user_type: null,
    }
  }
    
  );  
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const navigate=useNavigate();

   const handleClick=()=>{
        navigate("/");
    }

  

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
      const res = await axios.post(`${import.meta.env.VITE_REACT_VEL_API_BASE_URL}/registerApplicationUser`, payload);
      const api = res?.data;
      const response = api?.response;
      const err=api?.errors;
      if (response?.response === 'success') {
        navigate('/');
      } else {
        setServerError(api?.errors || api?.error?.message || response?.errors || response?.message || 'Registration failed');
        // setServerError(api?.error?.errors?.password);
        console.log(serverError);
        toast.error(ser);
      }
    } catch (e) {
      setServerError('Registration error');
      console.log('Registration error', e);
    } finally {
      setSubmitting(false);
    }
  };

  return <>
    <div className={styles.page}>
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
                                    {errors.name && <small className="text-danger">{errors.name.message}</small>}
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="gender">Gender</label>
                                    <select className="form-select" {...register('gender',{required:"Please provide gender",validate:(value)=>value!=="male",onChange:()=>{handelGenderChange()}})}>
                                        <option value="">-- Select Gender --</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                    {errors.gender && <small className="text-danger">{errors.gender.message}</small>}
                                    {errors?.gender?.type === "validate" && (<small className="text-danger">Cannot select male</small>)}
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input type="email"   {...register("email",{required:"Please provide email", pattern:{value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i ,message:"Email format wrong"} })} name="email" id="email" className="form-control" placeholder="Email"/>
                                    {errors.email && <small className="text-danger">{errors.email.message}</small>}
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="phone">Contact Number</label>
                                    <input type="text" id="phone" {...register('phone',{required:"Please provide number", pattern:{value:/^\+?[1-9][0-9]{7,14}$/,message:"Phone number format wrong"}})} className="form-control" placeholder="Phone"/>
                                    {errors.phone && <small className="text-danger">{errors.phone.message}</small>}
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
                                    {errors.user_type && <small className="text-danger">{errors.user_type.message}</small>}
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="city">City</label>
                                    <input type="text"{...register('city',{required:"Please provide city"})} className="form-control" placeholder="City"/>
                                    {errors.city && <small className="text-danger">{errors.city.message}</small>}
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="address">Address</label>
                                    <input type="text"{...register('address',{required:"Please provide address"})}  className="form-control" placeholder="Address"/>
                                    {errors.address && <small className="text-danger">{errors.address.message}</small>}
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="password">Password</label>
                                    <input type="password" size={6} {...register("password",{required:"Please provide password",minLength:{value:"6",message:"The password should be of at least 6 characters"}})}  className="form-control" placeholder="Password"/>
                                    {errors.password && <small className="text-danger">{errors.password.message}</small>}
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
