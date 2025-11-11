'use client';

import { useState } from 'react';

export default function ChatButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="chat-button"
        aria-label="Open chat"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: '#40606D',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(64, 96, 109, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(64, 96, 109, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(64, 96, 109, 0.4)';
        }}
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18" />
            <path d="M6 6l12 12" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setIsOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.3)',
              backdropFilter: 'blur(2px)',
              zIndex: 9998,
            }}
          />
          
          {/* Chat Window */}
          <div
            className="chat-window"
            style={{
              position: 'fixed',
              bottom: '90px',
              right: '2rem',
              width: '380px',
              maxWidth: '90vw',
              height: '500px',
              maxHeight: '70vh',
              background: 'white',
              borderRadius: '16px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              animation: 'slideUp 0.3s ease',
            }}
          >
            {/* Chat Header */}
            <div
              style={{
                padding: '1.25rem',
                background: '#40606D',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600 }}>
                  Chat with Us
                </h3>
                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', opacity: 0.9 }}>
                  We're here to help
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  padding: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                aria-label="Close chat"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Chat Messages Area */}
            <div
              style={{
                flex: 1,
                padding: '1.5rem',
                overflowY: 'auto',
                background: '#f8f9fa',
              }}
            >
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <div
                  style={{
                    display: 'inline-block',
                    padding: '1rem 1.5rem',
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                    marginBottom: '1rem',
                  }}
                >
                  <p style={{ margin: 0, color: '#40606D', fontSize: '0.95rem' }}>
                    👋 Hello! How can we help you today?
                  </p>
                </div>
                <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '1rem' }}>
                  Send us a message and we'll get back to you soon.
                </p>
              </div>
            </div>

            {/* Chat Input Area */}
            <div
              style={{
                padding: '1rem',
                borderTop: '1px solid rgba(0, 0, 0, 0.1)',
                background: 'white',
              }}
            >
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder="Type your message..."
                  style={{
                    flex: 1,
                    padding: '0.75rem 1rem',
                    border: '1px solid rgba(139, 115, 85, 0.2)',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                    outline: 'none',
                    color: '#40606D',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#40606D';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(139, 115, 85, 0.2)';
                  }}
                />
                <button
                  style={{
                    padding: '0.75rem 1.25rem',
                    background: '#40606D',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    transition: 'background 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#2d4855';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#40606D';
                  }}
                >
                  Send
                </button>
              </div>
            </div>
          </div>

          <style jsx>{`
            @keyframes slideUp {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}</style>
        </>
      )}
    </>
  );
}

