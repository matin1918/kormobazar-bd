"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function BillingPayments() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const t = {
    bn: {
      back: "← হোমপেজে ফিরে যান",
      title: "বিলিং ও পেমেন্টস",
      subtitle: "আপনার ব্যালেন্স, লেনদেনের ইতিহাস এবং পেমেন্ট মেথড পরিচালনা করুন।",
      availableBalance: "উত্তোলনের জন্য উপলব্ধ ব্যালেন্স",
      withdrawBtn: "টাকা তুলুন (Withdraw)",
      paymentMethods: "পেমেন্ট মেথডসমূহ",
      addMethodBtn: "+ নতুন মেথড যোগ করুন",
      bKashMethod: "বিকাশ (bKash) - Personal",
      bankMethod: "ব্যাংক অ্যাকাউন্ট - Dutch-Bangla Bank",
      transactionHistory: "লেনদেনের ইতিহাস",
      noTransactions: "কোনো লেনদেনের ইতিহাস পাওয়া যায়নি।",
      date: "তারিখ",
      description: "বিবরণ",
      amount: "পরিমাণ",
      status: "অবস্থা",
      success: "সফল",
    },
    en: {
      back: "← Back to Home",
      title: "Billing and Payments",
      subtitle: "Manage your balance, transaction history, and payment methods.",
      availableBalance: "Available Balance for Withdrawal",
      withdrawBtn: "Withdraw Funds",
      paymentMethods: "Payment Methods",
      addMethodBtn: "+ Add New Method",
      bKashMethod: "bKash - Personal",
      bankMethod: "Bank Account - Dutch-Bangla Bank",
      transactionHistory: "Transaction History",
      noTransactions: "No transaction history found.",
      date: "Date",
      description: "Description",
      amount: "Amount",
      status: "Status",
      success: "Success",
    },
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 text-gray-800 font-sans p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        {/* ব্যাক বাটন ও ভাষা পরিবর্তন */}
        <div className="flex justify-between items-center mb-6">
          <Link href="/" className="text-xs text-[#00875a] font-bold hover:underline">
            {t[lang].back}
          </Link>
          <button
            onClick={() => setLang(lang === "bn" ? "en" : "bn")}
            className="bg-white hover:bg-gray-100 text-gray-800 text-xs font-bold px-3 py-1.5 rounded-md border border-gray-300 transition-colors shadow-sm"
          >
            {lang === "bn" ? "English 🇬🇧" : "বাংলা 🇧🇩"}
          </button>
        </div>

        {/* পেজ হেডার */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">{t[lang].title}</h1>
          <p className="text-sm text-gray-600">{t[lang].subtitle}</p>
        </div>

        {/* ব্যালেন্স কার্ড */}
        <div className="bg-gradient-to-r from-[#1a2e1a] to-[#00875a] text-white rounded-2xl p-6 shadow-md mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-emerald-200 mb-1">{t[lang].availableBalance}</p>
            <h2 className="text-3xl font-extrabold">৳ ০.০০</h2>
          </div>
          <button 
            onClick={() => alert(lang === "bn" ? "আপনার পর্যাপ্ত ব্যালেন্স নেই।" : "Insufficient balance.")}
            className="bg-white text-[#00875a] hover:bg-emerald-50 text-xs font-bold px-5 py-2.5 rounded-xl transition-colors shadow"
          >
            {t[lang].withdrawBtn}
          </button>
        </div>

        {/* পেমেন্ট মেথড সেクション */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-base font-bold text-gray-900">{t[lang].paymentMethods}</h3>
            <button className="text-xs font-bold text-[#00875a] hover:underline">
              {t[lang].addMethodBtn}
            </button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl bg-gray-50">
              <div className="flex items-center gap-3">
                <span className="text-xl">📱</span>
                <span className="text-sm font-semibold text-gray-800">{t[lang].bKashMethod}</span>
              </div>
              <span className="text-xs bg-emerald-100 text-[#00875a] px-2.5 py-1 rounded-full font-bold">Default</span>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl bg-gray-50">
              <div className="flex items-center gap-3">
                <span className="text-xl">🏦</span>
                <span className="text-sm font-semibold text-gray-800">{t[lang].bankMethod}</span>
              </div>
              <span className="text-xs text-gray-400 font-medium">Connected</span>
            </div>
          </div>
        </div>

        {/* লেনদেনের ইতিহাস */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 mb-4">{t[lang].transactionHistory}</h3>
          <div className="text-center py-10 border border-dashed border-gray-200 rounded-xl">
            <p className="text-xs text-gray-500">{t[lang].noTransactions}</p>
          </div>
        </div>
      </div>
    </div>
  );
}