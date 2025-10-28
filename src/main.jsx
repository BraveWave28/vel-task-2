import { StrictMode } from 'react'
import { MycontextProvider } from './contextapi/context.jsx'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MycontextProvider>
      <App />
    </MycontextProvider>
  </StrictMode>,
)
