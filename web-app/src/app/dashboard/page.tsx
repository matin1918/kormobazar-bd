"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(savedUser));

    const fetchOrders = async () => {
      try {
        const win = window as any;
        if (win._db && win._fns) {
          const { collection, getDocs, query, orderBy } = win._fns;
          const q = query(collection(win._db, "orders"), orderBy("createdAt", "desc"));
          const querySnapshot = await getDocs(q);
          const list: any[] = [];
          querySnapshot.forEach((doc: any) => {
            list.push({ id: doc.id, ...doc.data() });
          });
          setOrders(list);
        } else {
          const localOrders = JSON.parse(localStorage.getItem("user_orders") || "[]");
          setOrders(localOrders);
        }
      } catch (err) {
        const localOrders = JSON.parse(localStorage.getItem("user_orders") || "[]");
        setOrders(localOrders);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[#00875a] rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-black text-gray-900">
          কর্মবাজার<span className="text-[#00875a]">BD</span>
        </Link>
        <button
          onClick={handleLogout}
          className="text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 px-3 py-1.5 rounded-md"
        >
          লগআউট
        </button>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">স্বাগতম, {user?.name}! 👋</h1>
            <p className="text-xs text-gray-500 mt-0.5">{user?.email}</p>
          </div>
          <span className="bg-green-100 text-[#00875a] text-xs font-bold px-3 py-1.5 rounded-full">
            ইউজার প্রোফাইল
          </span>
        </div>

        {/* Orders Section */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-base font-bold text-gray-900 mb-4">আপনার সকল অর্ডার</h2>

          {orders.length === 0 ? (
            <div className="text-center py-8 border-2 border-dashed border-gray-100 rounded-lg">
              <p className="text-xs text-gray-400 mb-3">আপনার কোনো অর্ডার পাওয়া যায়নি</p>
              <Link href="/" className="text-xs text-[#00875a] font-bold underline">
                নতুন সার্ভিস খুঁজুন
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 bg-gray-50">
                    <th className="p-3">সার্ভিস নাম</th>
                    <th className="p-3">বিক্রেতা</th>
                    <th className="p-3">মূল্য</th>
                    <th className="p-3">স্ট্যাটাস</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map((ord, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="p-3 font-semibold text-gray-800">{ord.gigTitle}</td>
                      <td className="p-3 text-gray-600">{ord.seller}</td>
                      <td className="p-3 font-bold text-[#00875a]">{ord.price}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          ord.status === "Completed" 
                            ? "bg-green-100 text-green-700"
                            : "bg-amber-100 text-amber-700"
                        }`}>
                          {ord.status || "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}