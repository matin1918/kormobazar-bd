import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, customerName, customerPhone, gigTitle } = body;

    // এখানে পেমেন্ট গেটওয়ে (যেমন SSLCommerz API) এ রিকোয়েস্ট পাঠাতে হবে
    // উদাহরণস্বরূপ ডাটা:
    const paymentData = {
      total_amount: amount,
      currency: "BDT",
      tran_id: `TRAN_${Date.now()}`,
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/payment/success`,
      fail_url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/payment/fail`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/payment/cancel`,
      cus_name: customerName,
      cus_phone: customerPhone,
    };

    // গেটওয়ে থেকে প্রাপ্ত GatewayPageURL ইউজারকে রিটার্ন করতে হবে
    // const response = await axios.post('sandbox_url', paymentData);
    
    return NextResponse.json({ 
      success: true, 
      message: "Payment URL generated",
      redirectUrl: "https://sandbox.sslcommerz.com/gwprocess/v4/..." // গেটওয়ে লিংক
    });

  } catch (error) {
    return NextResponse.json({ success: false, error: "Payment initiation failed" }, { status: 500 });
  }
}