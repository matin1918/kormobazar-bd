"use client";
import Link from "next/link";

export default function AccountSettings() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 font-sans">
      <Link href="/" className="text-xs text-[#00875a] font-bold mb-4 inline-block">← হোমপেজে ফিরে যান</Link>
      <h1 className="text-2xl font-black text-gray-900 mb-6">Account Settings</h1>
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <p className="text-sm text-gray-600">এখানে আপনার অ্যাকাউন্ট সেটিংস পরিবর্তন করতে পারবেন।</p>
      </div>
    </div>
  );
}