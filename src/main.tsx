import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter, Route } from 'react-router'
import { Routes } from 'react-router'
import About from './pages/About.tsx'
import Login from './pages/Login.tsx'
import Signup from './pages/Signup.tsx'
import Services from './pages/Services.tsx'
import ErrorPage from './pages/ErrorPage.tsx'
import RootLayout from './pages/RootLayout.tsx'
import UserLayout from './Users/UserLayout.tsx'
import Dashboard from './Users/Dashboard.tsx'
import UserProfile from './Users/UserProfile.tsx'
import UserHome from './Users/UserHome.tsx'
import OAuthSuccess from './pages/OAuthSuccess.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<RootLayout />}>

          <Route  index element={<App />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/services" element={<Services />} />
          <Route path="*" element={<ErrorPage />} />

           <Route path="/dashboard" element={<UserLayout />} >
                   <Route index element={<Dashboard/>}/>
                   <Route path='profile' element={<UserProfile/>} />
                   <Route path='userhome' element={<UserHome/>}/>
          </Route>
          <Route path="/oauth/success" element={<OAuthSuccess />} />  
          <Route path="/oauth/failure" element={<OAuthSuccess />} />  


        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
