'use client'
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';
const RegisterPage = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()
    const handleRegister = (data) => {
        console.log(data, "data")
    }
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col">
                <div className="card bg-base-100 w-full shrink-0 shadow-2xl">
                    <div className="card-body">
                         <h2 className='text-xl font-bold'>Register Your Account</h2>
                        <form onSubmit={handleSubmit(handleRegister)} className="fieldset">
                            <label className="label">Name</label>
                            <input type="text" {...register("name")} className="input" placeholder="Name" />
                            <label className="label">Photo URL</label>
                            <input type="text" {...register("photoUrl", { required: true })} className="input" placeholder="Photo URL" />
                            {errors.photoUrl && <span className='text-red-600'>This field is required</span>}
                            <label className="label">Email</label>
                            <input type="email" {...register("email", { required: true })} className="input" placeholder="Email" />
                            {errors.email && <span className='text-red-600'>This field is required</span>}
                            <label className="label">Password</label>
                            <input type="password" {...register("password", { required: true })} className="input" placeholder="Password" />
                            {errors.password && <span className='text-red-600'>This field is required</span>}
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button type="submit" className="btn btn-neutral mt-4">Register</button>
                            <p className="mt-4 text-xl">
                                Already have an account?{' '}
                                <Link className="text-blue-600" href="/login">Login</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;