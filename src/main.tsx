import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import Navbar from './sections/Navbar.tsx'
import Footer from './sections/Footer.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <Navbar/>
      <App />
      <Footer/>
    </BrowserRouter>
  </StrictMode>,
)
