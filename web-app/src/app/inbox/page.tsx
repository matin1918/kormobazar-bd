'use client';

import React, { useState } from 'react';

export default function InboxPage() {
  const [messages, setMessages] = useState<any[]>([
    { senderId: 'sean128', text: 'Hi Sean, if you have any job on your hand, please feel free to call me' },
    { senderId: 'me', text: 'Hi Sean, Are you on your health?' },
    { senderId: 'me', text: 'Hope you are well' }
  ]);
  const [inputText, setInputText] = useState('');

  // মেসেজ পাঠানোর হ্যান্ডলার
  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    setMessages((prev) => [
      ...prev,
      { senderId: 'me', text: inputText }
    ]);
    setInputText('');
  };

  return (
    <div style={{ display: 'flex', height: '100vh', border: '1px solid #ddd', background: '#fff', fontFamily: 'sans-serif' }}>
      
      {/* বাম পাশের ইনবক্স লিস্ট */}
      <div style={{ width: '320px', borderRight: '1px solid #ddd', overflowY: 'auto' }}>
        <div style={{ padding: '15px', fontWeight: 'bold', borderBottom: '1px solid #eee', fontSize: '16px' }}>All messages (1)</div>
        <div style={{ padding: '15px', background: '#f5f5f5', cursor: 'pointer', borderLeft: '4px solid #1dbf73' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>sean128</strong>
            <span style={{ fontSize: '11px', color: '#666' }}>10 months</span>
          </div>
          <p style={{ fontSize: '12px', color: '#666', margin: '5px 0 0 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            Hi Sean, if you have any job...
          </p>
        </div>
      </div>

      {/* মাঝের চ্যাট উইন্ডো */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* চ্যাট হেডার */}
        <div style={{ padding: '15px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong style={{ fontSize: '16px' }}>sean128</strong>
            <p style={{ fontSize: '11px', color: '#666', margin: '2px 0 0 0' }}>Last seen 5 days ago — 2:05 PM local time</p>
          </div>
        </div>
        
        {/* মেসেজ লিস্ট */}
        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', background: '#fafafa', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {messages.map((msg, index) => {
            const isMe = msg.senderId === 'me';
            return (
              <div key={index} style={{ textAlign: isMe ? 'right' : 'left' }}>
                <div style={{ fontSize: '11px', color: '#888', marginBottom: '3px' }}>
                  {isMe ? 'Me' : 'sean128'}
                </div>
                <div style={{
                  display: 'inline-block',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  background: isMe ? '#1dbf73' : '#e4e4e4',
                  color: isMe ? '#fff' : '#000',
                  maxWidth: '70%',
                  textAlign: 'left',
                  fontSize: '14px',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
                }}>
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* ইনপুট এরিয়া ও অফার বাটন */}
        <div style={{ padding: '15px', borderTop: '1px solid #eee', background: '#fff' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              style={{ flex: 1, padding: '12px', border: '1px solid #ddd', borderRadius: '4px', outline: 'none', fontSize: '14px' }}
            />
            <button
              onClick={handleSendMessage}
              style={{ padding: '12px 24px', background: '#1dbf73', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Send
            </button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '15px', color: '#666', fontSize: '18px', cursor: 'pointer' }}>
              <span>📎</span>
              <span>😊</span>
              <span>⚡</span>
              <span>📹</span>
            </div>
            <button
              onClick={() => alert("Create an offer clicked!")}
              style={{ padding: '8px 16px', background: '#fff', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer', fontWeight: '500' }}
            >
              Create an offer
            </button>
          </div>
        </div>
      </div>

      {/* ডান পাশের ইউজার ডিটেইলস প্যানেল */}
      <div style={{ width: '280px', borderLeft: '1px solid #ddd', padding: '20px', background: '#fff' }}>
        <div style={{ fontWeight: 'bold', marginBottom: '15px', fontSize: '15px' }}>Orders with you <span style={{ float: 'right', color: '#1dbf73', cursor: 'pointer' }}>Total (24)</span></div>
        <hr style={{ border: '0', borderTop: '1px solid #eee', marginBottom: '15px' }} />
        <div style={{ fontWeight: 'bold', marginBottom: '10px', fontSize: '14px' }}>About sean128</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#555', marginBottom: '8px' }}>
          <span>From</span>
          <span style={{ fontWeight: '500', color: '#000' }}>Ireland</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#555', marginBottom: '8px' }}>
          <span>On Fiverr since</span>
          <span style={{ fontWeight: '500', color: '#000' }}>Mar 2020</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#555' }}>
          <span>English</span>
          <span style={{ fontWeight: '500', color: '#000' }}>Basic</span>
        </div>
      </div>

    </div>
  );
}