"use client"

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Login() {

  const router = useRouter();
  const [user,setUser] = useState({
    email:"",
    password:"",
  
  });

  const [buttonDisabled,setButtonDisabled] = useState(false);
  const [loading,setLoading] = useState(false);
  const onLogin = async()=>{
    try {
      setLoading(true);

      const resp = await axios.post("/api/users/login",user);
      toast.success("Login Successfully");
      router.push("/profile")

    } catch (error:any) {
      toast.error(error.message);
    }finally{
      setLoading(false);
    }
  }


  useEffect(()=>{
    if(user.email.length>0 && user.password.length>0){
      setButtonDisabled(false);
    }else{
      setButtonDisabled(true);
    }
  },[user]);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>{loading?"Processing":"Login"}</h1>
      <hr/>
      <label htmlFor="email">email:</label>   
      <input className="p-4 border-8 border-blue-300 rounded-lg"
        id="email" 
        type="email" 
        value={user.email}
        onChange={(e)=>setUser({...user,email:e.target.value})}
        placeholder="Email"
      />
      <label htmlFor="password">password:</label>   
      <input className="p-4 border-8 border-blue-300 rounded-lg"
        id="password" 
        type="password" 
        value={user.password}
        onChange={(e)=>setUser({...user,password:e.target.value})}
        placeholder="Password"
      /> 
      <button 
        className="p-4 bg-blue-500 text-white rounded-lg mt-4"
        onClick={onLogin}
      >
        {buttonDisabled?"Wait":"Login"}
      </button>
      <Link href="/signup" className="mt-4 text-blue-500">
        Don't have an account? Sign Up
      </Link>
    </div>
  )
}
