import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Auto-load your Vercel environment variables on every device/browser
const STORAGE_KEY = 'africa_doc_intel_hub_v1';
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
  const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

  if (supabaseUrl || supabaseAnonKey || geminiApiKey) {
    saved.cloudConfig = {
      autoUpdateOnRun: true,
      ...(saved.cloudConfig || {}),
      ...(supabaseUrl ? { supabaseUrl } : {}),
      ...(supabaseAnonKey ? { supabaseAnonKey } : {}),
      ...(geminiApiKey ? { geminiApiKey } : {})
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }
} catch (err) {
  // Ignore storage restrictions
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
