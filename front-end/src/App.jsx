import { BrowserRouter, Routes, Route } from 'react-router-dom';
import React from 'react';
import './App.css'
import { HomePage } from './Pages/HomePage';
import { Login } from './Pages/Login';
import {SignPage} from './Pages/signUp';


export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
         <Route path="/login" element={<Login />} />
         <Route path="/signUp" element={<SignPage />} />
      </Routes>
    </BrowserRouter>
  );
}


