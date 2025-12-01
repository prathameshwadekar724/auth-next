"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Profile() {

  const router = useRouter();
  type UserProgile = {
    username:String,
    email:String
  }
  const [profile, setProfile] = useState<UserProgile | null>(null);

  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout successful");
      router.push("/login");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  // ✅ Fetch profile data once when component loads
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const resp = await axios.get("/api/users/profile");
        console.log(resp.data);
        setProfile(resp.data.data);   // Store data in state
      } catch (error) {
        toast.error("Failed to load profile");
        router.push("/login");
      }
    };

    fetchProfile();
  }, []); // empty array → run only once

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-3xl font-bold">Profile</h1>

      {/* Show user data */}
      {profile ? (
        <div className="mt-4 text-center">
          <p><strong>Username:</strong> {profile.username}</p>
          <p><strong>Email:</strong> {profile.email}</p>
        </div>
      ) : (
        <p className="mt-4">Loading...</p>
      )}

      <button 
        className="p-4 bg-blue-500 text-white rounded-lg mt-8"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
}
