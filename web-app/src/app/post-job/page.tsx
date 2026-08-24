"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function PostJobPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    category: "গ্রাফিক ডিজাইন",
    budget: "",
    description: "",
  });

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(savedUser));
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newJob = {
      title: formData.title,
      category: formData.category,
      budget: formData.budget,
      description: formData.description,
      postedBy: user?.name || "ক্লায়েন্ট",
      createdAt: new Date().toISOString(),
    };

    try {
      const existingJobs = JSON.parse(localStorage.getItem("local_jobs") || "[]");
      localStorage.setItem("local_jobs", JSON.stringify([newJob, ...existingJobs]));

      setLoading(false);
      alert("আপনার জবটি সফলভাবে পোস্ট করা হয়েছে!");
      router.push("/");
    } catch (error) {
      console.error("Job Post Error:", error);
      setLoading(false);
      alert("জব পোস্ট করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-black text-gray-900">
          কর্মবাজার<span className="text-[#00875a]">BD</span>
        </Link>
        <Link href="/" className="text-xs font-semibold text-gray-600 hover:text-[#00875a]">
          ← হোম পেজ
        </Link>
      </header>

      <main className="max-w-xl mx-auto px-4 py-10">
        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
          <h1 className="text-xl font-bold text-gray-900 mb-6">নতুন জব বা সার্ভিস পোস্ট করুন</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">জবের শিরোনাম</label>
              <input 
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="যেমন: প্রফেশনাল লোগো ডিজাইন"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#00875a]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">ক্যাটাগরি</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#00875a] bg-white"
              >
                <option value="গ্রাফিক ডিজাইন">গ্রাফিক ডিজাইন</option>
                <option value="ওয়েব ডেভেলপমেন্ট">ওয়েব ডেভেলপমেন্ট</option>
                <option value="মোবাইল অ্যাপ">মোবাইল অ্যাপ</option>
                <option value="কন্টেন্ট রাইটিং">কন্টেন্ট রাইটিং</option>
                <option value="ডিজিটাল মার্কেটিং">ডিজিটাল মার্কেটিং</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">বাজেট (টাকায়)</label>
              <input 
                type="number"
                required
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                placeholder="যেমন: ১৫০০"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#00875a]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">বিস্তারিত বিবরণ</label>
              <textarea 
                rows={4}
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="আপনার প্রজেক্ট বা সার্ভিস সম্পর্কে বিস্তারিত লিখুন..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#00875a]"
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#00875a] hover:bg-[#006644] text-white font-bold rounded-lg transition-colors text-sm disabled:opacity-50"
            >
              {loading ? "পোস্ট হচ্ছে..." : "জব পোস্ট করুন"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}