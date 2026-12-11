import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';
import Dashboard from './pages/Dashboard';
import PlayerDetails from './pages/PlayerDetails';

function Protected({authenticated,children}){return authenticated?children:<Navigate to="/admin/login" replace/>}
export default function App(){const [authenticated,setAuthenticated]=useState(false);return <><Navbar authenticated={authenticated} onLogout={()=>setAuthenticated(false)}/><Routes><Route path="/" element={<Home/>}/><Route path="/register" element={<Register/>}/><Route path="/admin/login" element={<AdminLogin onLogin={()=>setAuthenticated(true)}/>}/><Route path="/admin/dashboard" element={<Protected authenticated={authenticated}><Dashboard/></Protected>}/><Route path="/admin/players/:id" element={<Protected authenticated={authenticated}><PlayerDetails/></Protected>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes><Footer/></>}
