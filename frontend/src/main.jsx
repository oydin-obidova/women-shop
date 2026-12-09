import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import './index.css'

// Vite bazasi "/" yoki "/women-shop/" bo‘lishi mumkin — router ham shunga moslashadi.
const baza = import.meta.env.BASE_URL.replace(/\/$/, '')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={baza}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
