import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// این بخش به مرورگر می‌گوید که کدهای فایل App را داخل تگ root نمایش بده
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)