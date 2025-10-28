import{useForm} from 'react-hook-form'
import { useContext, useEffect } from 'react';
import { mycontext } from '../contextapi/context';
import {Navigate, useNavigate} from "react-router-dom"
import BloodBanks from './BloodBanks';
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css';
import "../assets/css/main.css";
import "../assets/css/auth.css";

function Login() {
    useEffect(() => {
        document.body.classList.add('auth-body');
        return () => {
            document.body.classList.remove('auth-body');
        };
    }, []);

    const {setuser, setrole} = useContext(mycontext);
    const navigate = useNavigate();

    const {register, handleSubmit, formState:{errors}} = useForm();

    const handleClick=()=>{
        navigate("/signup");
    }


    const onlogin = async (data) => {
        try {
            const res = await axios.post('https://blood-bank.veldev.com/Laravel-Blood-Bank/public/api/login', {
                email: data.user_id,
                password: data.password
            });

            const api = res?.data;
            const payload = api?.response;

            if (!payload || payload.response !== 'success' || !payload.token) {
                console.log(api?.error || { message: 'Login failed' });
                return;
            }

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

            axios.defaults.headers.common.Authorization = `Bearer ${token}`;
            navigate('/dashboard/bloodbanks');
        } catch (e) {
            console.log('Login error', e);
        }
    }

    return <>
    <div>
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
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="form-group">
                                    <label htmlFor="password">Password</label>
                                    <input type="password"{...register("password",{required:"Please provide password"})}  className="form-control" placeholder="Password"/>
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