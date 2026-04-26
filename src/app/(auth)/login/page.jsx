'use client'
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';

const LoginPage = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()
    const handleLogin = (data) => {
        console.log(data)
    }

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col">
                <div className="card bg-base-100 w-full shrink-0 shadow-2xl">
                    <div className="card-body">
                        <h2 className='text-xl font-bold'>Login Your Account</h2>
                        <form onSubmit={handleSubmit(handleLogin)} className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" {...register("email")} className="input" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" {...register("password", { required: true })} className="input" placeholder="Password" />
                            {errors.password && <span className='text-red-600'>This field is required</span>}
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button type="submit" className="btn btn-neutral mt-4">Login</button>
                            <p className="mt-4 text-xl">
                                Dont have an account?{' '}
                                <Link className="text-blue-600" href="/register">Register</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;