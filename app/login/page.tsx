"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError(res.error);
    } else {
      router.push("/wp-admin");
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#111] border border-white/10 p-8 rounded-lg shadow-2xl">
        <h1 className="font-serif text-3xl text-white text-center mb-2">Staff Portal</h1>
        <p className="text-gray-400 text-xs text-center tracking-widest uppercase mb-8">Shrishti&apos;s Aesthetics</p>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded mb-6 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="text-[10px] tracking-widest text-gray-400 uppercase font-bold mb-2 block">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border border-white/10 rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-[#2dd4bf]"
              required
            />
          </div>
          <div>
            <label className="text-[10px] tracking-widest text-gray-400 uppercase font-bold mb-2 block">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-white/10 rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-[#2dd4bf]"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#2dd4bf] text-white font-bold text-xs tracking-widest uppercase py-4 rounded mt-4 transition-colors hover:bg-[#5eead4]"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
