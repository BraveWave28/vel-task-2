import{useForm} from 'react-hook-form'
import { useContext } from 'react';
import { mycontext } from '../contextapi/context';
import {Navigate, useNavigate} from "react-router-dom"
import BloodBanks from './BloodBanks';
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css';
import "../assets/css/main.css";
import "../assets/css/auth.css";
import styles from './Login.module.css';
import toast from 'react-hot-toast';

function Login() {

    const {setuser, setrole} = useContext(mycontext);
    const navigate = useNavigate();

    const {register, handleSubmit, formState:{errors}} = useForm();

    const handleClick=()=>{
        navigate("/signup");
    }

    const baseUrl=import.meta.env.VITE_REACT_VEL_API_BASE_URL;
    

    const onlogin = async (data) => {
        try {
            const res = await axios.post(`${import.meta.env.VITE_REACT_VEL_API_BASE_URL}/login`, {
                email: data.user_id,
                password: data.password
            });

            const api = res?.data;
            const payload = api?.response;
            const er=api?.error;

            if (!payload || payload.response !== 'success' || !payload.token) {
                console.log(api?.error || { message: 'Login failed' });
                toast.error(er.message);
                return;
            }

            // const er=api?.error;
            // toast.error(er.message)
            // if(Array.isArray(er)&&er.length>1){
            //     toast.error(er.message);
            // }

            const { token, user } = payload;
            localStorage.setItem('token', token);
            if (user) {
                localStorage.setItem('role', user.userType ?? '');
                localStorage.setItem('userid', user.userId ?? '');
                localStorage.setItem('name', user.name ?? '');
                localStorage.setItem('email', user.email ?? '');
            }
            setuser(token);
            setrole(user?.userType ?? '');

           
            navigate('/dashboard/bloodbanks');
        } catch (e) {
            console.log('Login error', e);
            // toast.error(e.message);
        }
    }

    return <>
    <div className={styles.page}>
        <div className="auth-wrapper">
        <div className="card auth-card">
            <div className="card-body">
                <div className="auth-header">
                    <h2 className="card-title">Login</h2>
                    <p>Please enter your details to log into your account</p>
                </div>

                <form onSubmit={handleSubmit(onlogin)}>
                    <div className="auth-form">
                        <div className="row">
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="email">User ID</label>
                                    <input type="text" {...register('user_id',{required:"Please provide user_id"})}  className="form-control" placeholder="User ID"/>
                                    {errors.email && <small className="text-danger">{errors.email.message}</small>}
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="password">Password</label>
                                    <input type="password"{...register("password",{required:"Please provide password"})}  className="form-control" placeholder="Password"/>
                                    {errors.password && <small className="text-danger">{errors.password.message}</small>}
                                </div>
                            </div>
                        </div>
                        <div className="form-action-area">
                            <button type="submit" className="btn btn-red btn-fluid">Login</button>
                        </div>
                    </div>
                </form>

                <div className="auth-bottom-area">
                    <button onClick={handleClick} className="btn btn-link" >Sign up</button>
                </div>
            </div>
        </div>
    </div>
    </div>
    
    </>
}

export default Login