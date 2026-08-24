"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      // লোকাল স্টোরেজে ইউজার ডাটা সেভ
      const user = { name: isSignUp ? name : email.split("@")[0], email };
      localStorage.setItem("user", JSON.stringify(user));
      alert(isSignUp ? "সাইন-আপ সফল হয়েছে!" : "লগইন সফল হয়েছে!");
      router.push("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-md max-w-md w-full">
        <div className="text-center mb-6">
          <Link href="/" className="text-2xl font-black text-gray-900 inline-block mb-2">
            কর্মবাজার<span className="text-[#00875a]">BD</span>
          </Link>
          <h2 className="text-lg font-bold text-gray-800">
            {isSignUp ? "নতুন অ্যাকাউন্ট তৈরি করুন" : "আপনার অ্যাকাউন্টে লগইন করুন"}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">আপনার নাম</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="যেমন: মোঃ সাকিব"
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#00875a]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">ইমেইল ঠিকানা</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@mail.com"
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#00875a]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">পাসওয়ার্ড</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#00875a]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#00875a] hover:bg-[#006644] text-white font-bold rounded-lg transition-colors text-sm disabled:opacity-50"
          >
            {loading ? "প্রসেস হচ্ছে..." : isSignUp ? "রেজিস্টার করুন" : "লগইন করুন"}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-600">
          {isSignUp ? "আগে থেকেই অ্যাকাউন্ট আছে?" : "নতুন ইউজার?"}{" "}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-[#00875a] font-bold hover:underline ml-1"
          >
            {isSignUp ? "লগইন করুন" : "রেজিস্টার করুন"}
          </button>
        </div>
      </div>
    </div>
  );
}