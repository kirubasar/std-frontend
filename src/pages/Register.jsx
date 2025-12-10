import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import authServices from '../services/authServices';

const Register = () => {
    const navigate = useNavigate();
    const[form, setForm]= useState({
        username:'',
        email:'',
        password:'',
        role:'student'
    });
    const[err, setErr]=useState('');
    const[msg, setMsg]=useState('');
    const handleSubmit = async(e)=>{
        e.preventDefault();
        setErr('');
        setMsg('');  
        
        if(!form.username || !form.email || !form.password){
            setErr("All fields are required");
            return;
        }

        try{
            const res = await authServices.register(form);
            setMsg(res.data.message);

            setTimeout(()=> navigate("/"), 1000);
        }catch(error){
            const message = error.response?.data?.message || "Registration failed";
            
            if (message === "Email already exists") {
               setErr("User already exists. Go to login.");
               setTimeout(() => navigate("/"), 1200);
            } else {
               setErr(message || "Registration failed");
            }
        }
    }
  return (
    <div className="container d-flex justify-content-center align-items-center"
    style={{minHeight: "100vh"}}
    >
    <div className='card p-4 shadow-sm' style={{width:"400px"}}>
        <h3 className='mb-4 text-center'>Register</h3>
        {/*success message*/}
            {msg && <div className='alert alert-success'>{msg}</div>}
        {err && <div className='alert alert-danger'>{err}</div>}
        <form onSubmit={handleSubmit}>
            <div className='mb-3'>
                <input
                    className='form-control mb-3'
                    type='username'
                    placeholder='Username'
                    onChange={(e)=>setForm({...form, username:e.target.value})}
                />
            </div>
            <div className='mb-3'>
                <input
                    className='form-control mb-3'
                    type='email'
                    placeholder='Email'
                    onChange={(e)=>setForm({...form, email:e.target.value})}
                />
            </div>
            <div className='mb-3'>
                <input
                    className='form-control mb-3'
                    type='password'
                    placeholder='Password'
                    onChange={(e)=>setForm({...form, password:e.target.value})}
                /> 
            </div>
            <select
               className="form-select mb-3"
               onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
               <option value="student">Student</option>
               <option value="teacher">Teacher</option>
               <option value="admin">Admin</option>
            </select>
            <button className="btn btn-primary w-100" type="submit">
              Register
            </button>
        </form>
    </div>
    </div>
  )
}

export default Register