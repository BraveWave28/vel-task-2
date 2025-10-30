import { StrictMode } from 'react'
import { MycontextProvider } from './contextapi/context.jsx'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Toaster} from 'react-hot-toast'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MycontextProvider>
      <Toaster/>
      <App />
    </MycontextProvider>
  </StrictMode>,
)
