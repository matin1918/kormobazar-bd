'use client';

import React, { useState, useEffect } from 'react';

export default function ChatPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const [activeChatId] = useState('sample-chat-id'); // আপনার প্রজেক্ট অনুযায়ী ডাইনামিক চ্যাট আইডি দিতে পারেন

  // মেসেজ পাঠানোর হ্যান্ডলার
  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    // উইন্ডোতে ফায়ারবেস সেটআপ থাকলে সেখানে ডাটা পাঠানো হবে
    try {
      const db = (window as any)._firestore;
      const currentUser = (window as any)._auth?.currentUser;

      if (db && currentUser) {
        await db.collection('chats').doc(activeChatId).collection('messages').add({
          senderId: currentUser.uid,
          text: inputText,
          timestamp: new Date()
        });
      } else {
        // ফায়ারবেস না থাকলে লোকাল স্টেটে দেখানোর জন্য (টেস্টিংয়ের উদ্দেশ্যে)
        setMessages((prev) => [
          ...prev,
          { senderId: 'me', text: inputText }
        ]);
      }
      setInputText('');
    } catch (error) {
      console.error("Error sending message: ", error);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', border: '1px solid #ddd', background: '#fff', fontFamily: 'sans-serif' }}>
      
      {/* বাম পাশের ইনবক্স লিস্ট */}
      <div style={{ width: '300px', borderRight: '1px solid #ddd', overflowY: 'auto' }}>
        <div style={{ padding: '15px', fontWeight: 'bold', borderBottom: '1px solid #eee' }}>All messages</div>
        <div style={{ padding: '15px', background: '#f0f0f0', cursor: 'pointer' }}>
          <strong>sean128</strong>
          <p style={{ fontSize: '12px', color: '#666', margin: '5px 0 0 0' }}>Hi Sean, if you have any job...</p>
        </div>
      </div>

      {/* মাঝের চ্যাট উইন্ডো */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '15px', borderBottom: '1px solid #eee', fontWeight: 'bold' }}>
          sean128 (Active Chat)
        </div>
        
        <div style={{ flex: 1, padding: '15px', overflowY: 'auto', background: '#fafafa', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {messages.map((msg, index) => {
            const isMe = msg.senderId === 'me' || msg.senderId === (window as any)?._auth?.currentUser?.uid;
            return (
              <div key={index} style={{ textAlign: isMe ? 'right' : 'left' }}>
                <div style={{
                  display: 'inline-block',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  background: isMe ? '#1dbf73' : '#e4e4e4',
                  color: isMe ? '#fff' : '#000',
                  maxWidth: '70%',
                  textAlign: 'left'
                }}>
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* ইনপুট এরিয়া */}
        <div style={{ padding: '15px', borderTop: '1px solid #eee', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type a message..."
            style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '4px', outline: 'none' }}
          />
          <button
            onClick={() => alert("Create an offer feature clicked!")}
            style={{ padding: '10px 15px', background: '#fff', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer' }}
          >
            Create an offer
          </button>
          <button
            onClick={handleSendMessage}
            style={{ padding: '10px 20px', background: '#1dbf73', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Send
          </button>
        </div>
      </div>

      {/* ডান পাশের ইউজার ডিটেইলস প্যানেল */}
      <div style={{ width: '250px', borderLeft: '1px solid #ddd', padding: '15px' }}>
        <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>About user</div>
        <p style={{ fontSize: '14px', color: '#444' }}><strong>Name:</strong> sean128</p>
        <p style={{ fontSize: '14px', color: '#444' }}><strong>From:</strong> Ireland</p>
        <p style={{ fontSize: '14px', color: '#444' }}><strong>Member since:</strong> Mar 2020</p>
      </div>

    </div>
  );
}