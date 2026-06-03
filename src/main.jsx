import React from 'react'
import ReactDOM from 'react-dom/client'
import 'animate.css'
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import './style.css'
import Home from './views/home.jsx'
import NotFound from './views/not-found.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)