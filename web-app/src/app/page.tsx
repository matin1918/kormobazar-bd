"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [gigs, setGigs] = useState<any[]>([]);
  const [filteredGigs, setFilteredGigs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("সবগুলো");
  const [user, setUser] = useState<any>(null);
  
  // ভাষা স্টেট (bn = বাংলা, en = ইংরেজি)
  const [lang, setLang] = useState<"bn" | "en">("bn");

  // ডিকশনারি (বাংলা এবং ইংরেজি টেক্সট)
  const t = {
    bn: {
      brand: "কর্মবাজার",
      searchPlaceholder: "সার্ভিস খুঁজুন...",
      searchBtn: "খুঁজুন",
      postJob: "= জব পোস্ট করুন",
      login: "লগইন",
      register: "রেজিস্টার",
      logout: "লগআউট",
      heroTitle: "বাংলাদেশের সেরা ফ্রিল্যান্সিং",
      heroHighlight: "মার্কেটপ্লেস",
      heroSubtitle: "আপনার স্বপ্নের প্রজেক্টের জন্য সঠিক ফ্রিল্যান্সার খুঁজুন",
      all: "সবগুলো",
      graphic: "গ্রাফিক ডিজাইন",
      web: "ওয়েব ডেভেলপমেন্ট",
      mobile: "মোবাইল অ্যাপ",
      content: "কন্টেন্ট রাইটিং",
      marketing: "ডিজিটাল মার্কেটিং",
      popularServices: "জনপ্রিয় সার্ভিসসমূহ",
      categoryServices: "সংক্রান্ত সার্ভিস",
      total: "মোট:",
      items: "টি",
      noService: "কোনো সার্ভিস পাওয়া যায়নি!",
      priceLabel: "মূল্য",
    },
    en: {
      brand: "Kormobazar",
      searchPlaceholder: "Search services...",
      searchBtn: "Search",
      postJob: "+ Post Job",
      login: "Login",
      register: "Register",
      logout: "Logout",
      heroTitle: "Bangladesh's Best Freelancing",
      heroHighlight: "Marketplace",
      heroSubtitle: "Find the right freelancer for your dream project",
      all: "All",
      graphic: "Graphic Design",
      web: "Web Development",
      mobile: "Mobile App",
      content: "Content Writing",
      marketing: "Digital Marketing",
      popularServices: "Popular Services",
      categoryServices: "Services in",
      total: "Total:",
      items: "",
      noService: "No services found!",
      priceLabel: "Price",
    },
  };

  const categories = [
    t[lang].all,
    t[lang].graphic,
    t[lang].web,
    t[lang].mobile,
    t[lang].content,
    t[lang].marketing,
  ];

  const dummyGigs = [
    { id: "1", title: lang === "bn" ? "প্রফেশনাল লোগো এবং ব্র্যান্ডিং ডিজাইন" : "Professional Logo & Branding Design", price: lang === "bn" ? "৳ ১,৫০০" : "৳ 1,500", seller: "রাকিব হাসান", rating: "4.9", bg: "#ffe0ef", icon: "🎨", category: t[lang].graphic },
    { id: "2", title: lang === "bn" ? "রেসপনসিভ নেক্সট জেএস ওয়েবসাইট তৈরি" : "Responsive Next.js Website Development", price: lang === "bn" ? "৳ ৮,০০০" : "৳ 8,000", seller: "আরিফ আহমেদ", rating: "5.0", bg: "#dde8ff", icon: "💻", category: t[lang].web },
    { id: "3", title: lang === "bn" ? "এসইও ফ্রেন্ডলি কন্টেন্ট ও আর্টিকেল রাইটিং" : "SEO Friendly Content & Article Writing", price: lang === "bn" ? "৳ ১,০০০" : "৳ 1,000", seller: "সাদিয়া আক্তার", rating: "4.8", bg: "#d6f5e3", icon: "📝", category: t[lang].content },
    { id: "4", title: lang === "bn" ? "ফেসবুক ও ইনস্টাগ্রাম ডিজিটাল মার্কেটিং" : "Facebook & Instagram Digital Marketing", price: lang === "bn" ? "৳ ২,৫০০" : "৳ 2,500", seller: "তানভীর হোসেন", rating: "4.7", bg: "#fff0cc", icon: "🚀", category: t[lang].marketing },
  ];

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const localJobs = JSON.parse(localStorage.getItem("local_jobs") || "[]");
    
    const formattedLocalJobs = localJobs.map((job: any, index: number) => ({
      id: `local-${index}`,
      title: job.title,
      price: `৳ ${job.budget}`,
      seller: job.postedBy,
      rating: "5.0",
      bg: "#e6f7f2",
      icon: "💼",
      category: job.category
    }));

    const allGigs = [...formattedLocalJobs, ...dummyGigs];
    setGigs(allGigs);
    setFilteredGigs(allGigs);
    setLoading(false);
  }, [lang]);

  useEffect(() => {
    let result = gigs;

    if (selectedCategory !== t[lang].all) {
      result = result.filter((g) => g.category === selectedCategory);
    }

    if (searchQuery.trim() !== "") {
      result = result.filter(
        (g) =>
          g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          g.seller.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredGigs(result);
  }, [searchQuery, selectedCategory, gigs, lang]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <div className="w-full min-h-screen bg-white text-gray-800 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="text-xl font-black text-gray-900">
          {t[lang].brand}<span className="text-[#00875a]">BD</span>
        </Link>

        <div className="flex-1 max-w-md flex border border-gray-300 rounded-full overflow-hidden">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t[lang].searchPlaceholder} 
            className="flex-1 px-4 py-1.5 text-sm outline-none" 
          />
          <button className="bg-[#00875a] hover:bg-[#006644] text-white px-4 text-sm font-semibold">{t[lang].searchBtn}</button>
        </div>

        <div className="flex items-center gap-3">
          {/* ভাষা পরিবর্তনের বাটন */}
          <button
            onClick={() => setLang(lang === "bn" ? "en" : "bn")}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-3 py-1.5 rounded-md border border-gray-300 transition-colors"
          >
            {lang === "bn" ? "English 🇬🇧" : "বাংলা 🇧🇩"}
          </button>

          <Link href="/post-job" className="bg-emerald-50 text-[#00875a] border border-[#00875a] text-xs font-bold px-3 py-1.5 rounded-md hover:bg-emerald-100">
            {t[lang].postJob}
          </Link>
          
          {user ? (
            <div className="flex items-center gap-2">
              <Link 
                href="/dashboard"
                className="text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-md transition-colors flex items-center gap-1"
              >
                👤 {user.name}
              </Link>
              <button 
                onClick={handleLogout}
                className="text-xs font-semibold text-red-600 hover:underline px-1"
              >
                {t[lang].logout}
              </button>
            </div>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-gray-700 px-2 py-1 hover:text-[#00875a]">
                {t[lang].login}
              </Link>
              <Link href="/login" className="bg-[#00875a] hover:bg-[#006644] text-white text-sm font-semibold px-4 py-1.5 rounded-md">
                {t[lang].register}
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Categories Nav */}
      <nav className="flex items-center gap-4 px-6 border-b border-gray-200 overflow-x-auto text-sm text-gray-600 whitespace-nowrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`py-3 transition-colors ${
              selectedCategory === cat
                ? "font-bold text-[#00875a] border-b-2 border-[#00875a]"
                : "hover:text-[#00875a]"
            }`}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1a2e1a] via-[#1e4d2b] to-[#00875a] text-white text-center py-12 px-4">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
          {t[lang].heroTitle} <span className="text-[#b9f0d8]">{t[lang].heroHighlight}</span>
        </h1>
        <p className="opacity-90 text-sm mb-6">{t[lang].heroSubtitle}</p>
      </section>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {selectedCategory === t[lang].all ? t[lang].popularServices : `${selectedCategory} ${t[lang].categoryServices}`}
          </h2>
          <span className="text-xs font-semibold text-gray-500">{t[lang].total} {filteredGigs.length} {t[lang].items}</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-gray-200 border-t-[#00875a] rounded-full animate-spin"></div>
          </div>
        ) : filteredGigs.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-300">
            <p className="text-gray-500 text-sm">{t[lang].noService}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredGigs.map((gig) => (
              <Link href={`/gig/${gig.id}`} key={gig.id} className="block">
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all cursor-pointer hover:-translate-y-1 hover:border-[#00875a]">
                  <div style={{ backgroundColor: gig.bg }} className="h-40 flex items-center justify-center text-5xl">
                    {gig.icon}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-[#00875a] text-white text-[10px] font-bold flex items-center justify-center">
                        {gig.seller[0]}
                      </div>
                      <span className="text-xs text-gray-500">{gig.seller}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-3 min-h-[40px]">{gig.title}</h3>
                    <hr className="border-gray-100 my-2" />
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-gray-500 flex items-center gap-1">
                        <span className="text-amber-500">★</span> {gig.rating}
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-gray-400">{t[lang].priceLabel}</div>
                        <div className="text-sm font-extrabold text-gray-900">{gig.price}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}