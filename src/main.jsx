import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { store } from './app/store.js'
import { Provider } from 'react-redux'
import React from 'react'
import { AuthProvider } from './Context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
   <React.StrictMode>
   <BrowserRouter>
   <Provider store={store}>
            <AuthProvider>
                <App/>
            </AuthProvider></Provider>
    </BrowserRouter>
    </React.StrictMode>
)