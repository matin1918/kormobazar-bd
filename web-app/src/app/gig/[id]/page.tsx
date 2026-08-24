"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function GigDetailPage() {
  const params = useParams();
  const router = useRouter();
  const gigId = params.id as string;

  const [gig, setGig] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  const [orderData, setOrderData] = useState({ name: "", phone: "", notes: "" });
  const [paymentMethod, setPaymentMethod] = useState("bkash");
  const [trxId, setTrxId] = useState("");
  const [orderLoading, setOrderLoading] = useState(false);

  // Chat States & Firebase Sync
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [currentUser, setCurrentUser] = useState<any>(null);

  const dummyGigs: Record<string, any> = {
    "1": { title: "প্রফেশনাল লোগো এবং ব্র্যান্ডিং ডিজাইন", price: "৳ ১,১৫০০", seller: "রাকিব হাসান", rating: "4.9", bg: "#ffe0ef", icon: "🎨", category: "গ্রাফিক ডিজাইন", description: "আমি আপনার ব্র্যান্ডের জন্য আকর্ষণীয় এবং প্রফেশনাল ভেক্টর লোগো ও সম্পূর্ণ ব্র্যান্ড গাইডলাইন তৈরি করে দেব।" },
    "2": { title: "রেসপনসিভ নেক্সট জেএস ওয়েবসাইট তৈরি", price: "৳ ৮,০০০", seller: "আরিফ আহমেদ", rating: "5.0", bg: "#dde8ff", icon: "💻", category: "ওয়েব ডেভেলপমেন্ট", description: "Next.js এবং Tailwind CSS ব্যবহার করে সুপার ফাস্ট, এসইও-বান্ধব ও পুরোপুরি রেসপনসিভ ওয়েবসাইট ডেভেলপমেন্ট।" },
    "3": { title: "এসইও ফ্রেন্ডলি কন্টেন্ট ও আর্টিকেল রাইটিং", price: "৳ ১,০০০", seller: "সাদিয়া আক্তার", rating: "4.8", bg: "#d6f5e3", icon: "📝", category: "কন্টেন্ট রাইটিং", description: "গুগল র‍্যাংকিং উপযোগী মৌলিক, ১০০% প্যালজিয়ারিজম মুক্ত এবং আকর্ষণীয় কন্টেন্ট রাইটিং সার্ভিস।" },
    "4": { title: "ফেসবুক ও ইনস্টাগ্রাম ডিজিটাল মার্কেটিং", price: "৳ ২,৫০০", seller: "তানভীর হোসেন", rating: "4.7", bg: "#fff0cc", icon: "🚀", category: "ডিজিটাল মার্কেটিং", description: "টার্গেটেড অডিয়েন্স সেটআপ, ফেসবুক এডস ক্যাম্পেইন পরিচালনা এবং সেলস দ্বিগুণ করার মার্কেটিং স্ট্র্যাটেজি।" },
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }

    const fetchGig = async () => {
      // ১. প্রথমে চেক করি ডামি জবের মধ্যে আছে কিনা (যেমন: "1", "2", "3", "4")
      if (dummyGigs[gigId]) {
        setGig(dummyGigs[gigId]);
        setLoading(false);
        return;
      }

      // ২. এবার চেক করি এটি লোকাল স্টোরেজের কোনো জব কি না (যেমন: "local-0", "local-1")
      try {
        const localJobs = JSON.parse(localStorage.getItem("local_jobs") || "[]");
        
        // যদি আইডিটি "local-index" ফরম্যাটের হয়
        if (gigId && gigId.startsWith("local-")) {
          const indexStr = gigId.replace("local-", "");
          const index = parseInt(indexStr, 10);
          
          if (!isNaN(index) && localJobs[index]) {
            const foundJob = localJobs[index];
            setGig({
              title: foundJob.title,
              price: foundJob.budget ? `৳ ${foundJob.budget}` : "৳ ৫০-১০০",
              seller: foundJob.postedBy || "ক্লায়েন্ট",
              rating: "5.0",
              bg: "#e6f7f2",
              icon: "💼",
              category: foundJob.category || "অন্যান্য",
              description: foundJob.description || "কোনো বিস্তারিত বিবরণ দেওয়া হয়নি।",
            });
            setLoading(false);
            return;
          }
        }

        // যদি সরাসরি পুরো অবজেক্ট আইডি বা অন্য কোনো লোকাল কি হয়ে থাকে
        const foundLocalJob = localJobs.find((j: any) => j.id === gigId);
        if (foundLocalJob) {
          setGig({
            title: foundLocalJob.title,
            price: foundLocalJob.budget ? `৳ ${foundLocalJob.budget}` : "৳ ৫০-১০০",
            seller: foundLocalJob.postedBy || "ক্লায়েন্ট",
            rating: "5.0",
            bg: "#e6f7f2",
            icon: "💼",
            category: foundLocalJob.category || "অন্যান্য",
            description: foundLocalJob.description || "কোনো বিস্তারিত বিবরণ দেওয়া হয়নি।",
          });
          setLoading(false);
          return;
        }
      } catch (err) {
        console.error("Local storage read error:", err);
      }

      // ৩. সবশেষে ফায়ারবেস বা ডিফল্ট ফলব্যাক
      try {
        const win = window as any;
        if (win._db && win._fns) {
          const { doc, getDoc } = win._fns;
          const docRef = doc(win._db, "jobs", gigId);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const data = docSnap.data();
            setGig({
              title: data.title,
              price: data.budget ? `৳ ${data.budget}` : "৳ ৫০-১০০",
              seller: data.postedBy || "ক্লায়েন্ট",
              rating: "5.0",
              bg: "#e6f7f2",
              icon: "💼",
              category: data.category || "অন্যান্য",
              description: data.description || "কোনো বিস্তারিত বিবরণ দেওয়া হয়নি।",
            });
          } else {
            setGig(dummyGigs["1"]);
          }
        } else {
          setGig(dummyGigs["1"]);
        }
      } catch (error) {
        setGig(dummyGigs["1"]);
      } finally {
        setLoading(false);
      }
    };

    fetchGig();
  }, [gigId]);

  // Firebase Realtime Chat Listener
  useEffect(() => {
    if (!isChatOpen) return;

    let unsubscribe: any;
    try {
      const win = window as any;
      if (win._db && win._fns) {
        const { collection, query, where, orderBy, onSnapshot } = win._fns;
        const q = query(
          collection(win._db, "chats"),
          where("gigId", "==", gigId),
          orderBy("createdAt", "asc")
        );

        unsubscribe = onSnapshot(q, (snapshot: any) => {
          const chatList: any[] = [];
          snapshot.forEach((doc: any) => {
            chatList.push({ id: doc.id, ...doc.data() });
          });
          setMessages(chatList);
        });
      }
    } catch (error) {
      console.error("Chat sync error:", error);
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [isChatOpen, gigId]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const senderName = currentUser?.name || "অতিথি";
    const messageText = newMessage;
    setNewMessage("");

    try {
      const win = window as any;
      if (win._db && win._fns) {
        const { collection, addDoc, serverTimestamp } = win._fns;
        await addDoc(collection(win._db, "chats"), {
          gigId,
          sender: senderName,
          text: messageText,
          createdAt: serverTimestamp(),
        });
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: senderName, text: messageText },
        ]);
      }
    } catch (error) {
      console.error("Send message error:", error);
    }
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderLoading(true);

    const newOrder = {
      gigId,
      gigTitle: gig?.title,
      price: gig?.price,
      seller: gig?.seller,
      customerName: orderData.name,
      customerPhone: orderData.phone,
      paymentMethod,
      trxId,
      notes: orderData.notes,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    try {
      const win = window as any;
      if (win._db && win._fns) {
        const { collection, addDoc } = win._fns;
        await addDoc(collection(win._db, "orders"), newOrder);
      } else {
        const existingOrders = JSON.parse(localStorage.getItem("user_orders") || "[]");
        localStorage.setItem("user_orders", JSON.stringify([newOrder, ...existingOrders]));
      }

      setOrderLoading(false);
      setIsModalOpen(false);
      alert(`ধন্যবাদ ${orderData.name}! আপনার অর্ডার ও পেমেন্ট সফলভাবে জমা হয়েছে।`);
      setOrderData({ name: "", phone: "", notes: "" });
      setTrxId("");
    } catch (error) {
      console.error("Order error:", error);
      setOrderLoading(false);
    }
  };

  if (loading || !gig) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[#00875a] rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-black text-gray-900">
          কর্মবাজার<span className="text-[#00875a]">BD</span>
        </Link>
        <button onClick={() => router.back()} className="text-xs font-semibold text-gray-600 hover:text-[#00875a]">
          ← ফিরে যান
        </button>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div style={{ backgroundColor: gig.bg }} className="h-64 flex items-center justify-center text-7xl">
            {gig.icon}
          </div>

          <div className="p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-green-100 text-[#00875a] text-xs px-2.5 py-1 rounded-full font-bold">
                {gig.category}
              </span>
              <span className="text-xs text-amber-500 font-bold flex items-center gap-1">
                ★ {gig.rating}
              </span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-4">{gig.title}</h1>

            <div className="flex items-center justify-between border-y border-gray-100 py-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00875a] text-white font-bold flex items-center justify-center">
                  {gig.seller ? gig.seller[0] : "C"}
                </div>
                <div>
                  <div className="text-xs text-gray-400">বিক্রেতা</div>
                  <div className="text-sm font-semibold text-gray-800">{gig.seller}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400">মূল্য</div>
                <div className="text-2xl font-black text-[#00875a]">{gig.price}</div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-base font-bold text-gray-900 mb-2">সার্ভিস বিবরণ</h2>
              <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{gig.description}</p>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setIsChatOpen(true)}
                className="w-1/2 py-3.5 border-2 border-[#00875a] text-[#00875a] font-bold rounded-lg hover:bg-emerald-50 transition-colors text-base flex items-center justify-center gap-2"
              >
                💬 মেসেজ দিন
              </button>

              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-1/2 py-3.5 bg-[#00875a] hover:bg-[#006644] text-white font-bold rounded-lg transition-colors text-base"
              >
                অর্ডার করুন
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Chat Box */}
      {isChatOpen && (
        <div className="fixed bottom-4 right-4 max-w-sm w-full bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden flex flex-col h-[400px]">
          <div className="bg-[#00875a] text-white p-3.5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-green-300 animate-pulse"></div>
              <span className="font-bold text-sm">{gig.seller}</span>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="text-white font-bold text-sm">✕</button>
          </div>

          <div className="flex-1 p-3 overflow-y-auto space-y-2.5 bg-gray-50">
            {messages.length === 0 ? (
              <p className="text-center text-xs text-gray-400 py-4">কথোপকথন শুরু করতে মেসেজ লিখুন...</p>
            ) : (
              messages.map((msg, index) => {
                const isMe = msg.sender === (currentUser?.name || "অতিথি");
                return (
                  <div key={index} className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
                    <span className="text-[9px] text-gray-400 mb-0.5">{msg.sender}</span>
                    <div 
                      className={`max-w-[80%] p-2.5 rounded-lg text-xs leading-relaxed ${
                        isMe 
                          ? "bg-[#00875a] text-white" 
                          : "bg-white border border-gray-200 text-gray-800"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form onSubmit={handleSendMessage} className="p-2 border-t border-gray-200 flex gap-2 bg-white">
            <input 
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="মেসেজ লিখুন..."
              className="flex-1 px-3 py-1.5 text-xs border border-gray-300 rounded-md outline-none focus:border-[#00875a]"
            />
            <button type="submit" className="bg-[#00875a] text-white px-3 py-1.5 rounded-md text-xs font-bold hover:bg-[#006644]">
              পাঠান
            </button>
          </form>
        </div>
      )}

      {/* Order & Payment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center transition-colors"
            >
              ✕
            </button>
            <h3 className="text-lg font-bold text-gray-900 mb-1">অর্ডার ও পেমেন্ট সম্পন্ন করুন</h3>
            <p className="text-xs text-gray-500 mb-5">{gig.title} ({gig.price})</p>

            <form onSubmit={handleOrderSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">আপনার নাম</label>
                <input 
                  type="text" 
                  required
                  value={orderData.name}
                  onChange={(e) => setOrderData({ ...orderData, name: e.target.value })}
                  placeholder="যেমন: মোঃ আব্দুল্লাহ" 
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#00875a]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">মোবাইল নম্বর</label>
                <input 
                  type="tel" 
                  required
                  value={orderData.phone}
                  onChange={(e) => setOrderData({ ...orderData, phone: e.target.value })}
                  placeholder="017XXXXXXXX" 
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#00875a]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">পেমেন্ট মাধ্যম বেছে নিন</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("bkash")}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-xs font-bold transition-all ${
                      paymentMethod === "bkash" 
                        ? "border-[#e2136e] bg-pink-50/60 text-[#e2136e] shadow-sm ring-2 ring-[#e2136e]/20" 
                        : "border-gray-200 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center p-1.5 shadow-sm shrink-0">
                      <img 
                        src="https://www.logo.wine/a/logo/BKash/BKash-Icon-Logo.wine.svg" 
                        alt="bKash" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-bold leading-tight">বিকাশ</div>
                      <div className="text-[10px] font-normal text-gray-500">bKash</div>
                    </div>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("nagad")}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-xs font-bold transition-all ${
                      paymentMethod === "nagad" 
                        ? "border-[#ec1c24] bg-red-50/60 text-[#ec1c24] shadow-sm ring-2 ring-[#ec1c24]/20" 
                        : "border-gray-200 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center p-1 shadow-sm shrink-0">
                      <img 
                        src="https://www.logo.wine/a/logo/Nagad/Nagad-Logo.wine.svg" 
                        alt="Nagad" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-bold leading-tight">নগদ</div>
                      <div className="text-[10px] font-normal text-gray-500">Nagad</div>
                    </div>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("bank")}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-xs font-bold transition-all ${
                      paymentMethod === "bank" 
                        ? "border-[#006a4e] bg-emerald-50/60 text-[#006a4e] shadow-sm ring-2 ring-[#006a4e]/20" 
                        : "border-gray-200 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#006a4e] text-white flex items-center justify-center text-lg shadow-sm shrink-0">
                      🏦
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-bold leading-tight">ব্যাংক</div>
                      <div className="text-[10px] font-normal text-gray-500">Bank Transfer</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-xs font-bold transition-all ${
                      paymentMethod === "cod" 
                        ? "border-[#00875a] bg-emerald-50/60 text-[#00875a] shadow-sm ring-2 ring-[#00875a]/20" 
                        : "border-gray-200 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#00875a] text-white flex items-center justify-center text-lg shadow-sm shrink-0">
                      💵
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-bold leading-tight">ক্যাশ অন</div>
                      <div className="text-[10px] font-normal text-gray-500">Cash on Delivery</div>
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">ট্রানজেকশন আইডি (অনলাইন পেমেন্টের জন্য)</label>
                <input 
                  type="text" 
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value)}
                  placeholder="যেমন: 9N74K8... (ঐচ্ছিক)" 
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#00875a]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">অতিরিক্ত নির্দেশনা (ঐচ্ছিক)</label>
                <textarea 
                  rows={2}
                  value={orderData.notes}
                  onChange={(e) => setOrderData({ ...orderData, notes: e.target.value })}
                  placeholder="কাজ সম্পর্কে কিছু বলতে চাইলে লিখুন..." 
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:border-[#00875a]"
                />
              </div>

              <button 
                type="submit" 
                disabled={orderLoading}
                className="w-full py-3.5 bg-[#00875a] hover:bg-[#006644] text-white font-bold rounded-xl transition-colors text-sm disabled:opacity-50 mt-2 shadow-lg shadow-emerald-700/20"
              >
                {orderLoading ? "পেমেন্ট প্রসেস হচ্ছে..." : "পেমেন্ট কনফার্ম করুন"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}