"use client"

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function signup() {

  const router = useRouter();
  const [user,setUser] = useState({
    email:"",
    password:"",
    username:""
  });

  const [buttonDisabled,setButtonDisabled] = useState(false);
  const [loading,setLoading] = useState(false);
  const onSignUp = async()=>{
    try {
      setLoading(true);
      const resp = await axios.post("/api/users/signup",user);

      console.log("Signup success",resp.data);
      toast.success("Signup successful. Please login.");
      router.push("/login"); 
    } catch (error) {
      toast.error("Something went wrong");
    }finally{
      setLoading(false);
    }
  }

  useEffect(()=>{
    if(user.email.length>0 && user.password.length>0 && user.username.length>0){
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  },[user]);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>{loading? "Processing":"Signup"}</h1>
      <hr/>
      <label htmlFor="username">username:</label>   
      <input className="p-4 border-8 border-blue-300 rounded-lg"
        id="username" 
        type="text" 
        value={user.username}
        onChange={(e)=>setUser({...user,username:e.target.value})}
        placeholder="Username"
      />  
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
        onClick={onSignUp}
      >
        {buttonDisabled ? "Fill all the fields" : "Sign Up"}
      </button>
      <Link href="/login" className="mt-4 text-blue-500">
        Already have an account? Login
      </Link>
    </div>
  )
}
