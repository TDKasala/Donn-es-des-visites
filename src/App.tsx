/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import { Database, LayoutDashboard, Upload as UploadIcon, Menu, X } from 'lucide-react';

function Navigation() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <aside className="w-full md:w-[240px] bg-white border-b md:border-b-0 md:border-r border-slate-200 flex flex-col shrink-0 md:h-screen sticky top-0 z-20">
      <div className="px-4 md:px-6 py-4 md:py-6 md:pb-8 flex items-center justify-between">
        <div className="text-xl font-bold text-blue-600 flex items-center gap-2">
          <Database className="w-6 h-6" />
          SchoolData
        </div>
        <button className="md:hidden p-2 text-slate-500" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      <nav className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col pb-4 md:pb-0`}>
        <Link 
          to="/" 
          onClick={() => setIsOpen(false)}
          className={`px-4 md:px-6 py-3 text-[0.9rem] font-medium flex items-center gap-3 md:border-l-[3px] ${location.pathname === '/' ? 'text-blue-600 bg-blue-50 md:border-blue-600' : 'text-slate-500 border-transparent hover:bg-slate-50'}`}
        >
          <LayoutDashboard className="w-[18px] h-[18px]" />
          Tableau de bord
        </Link>
        <Link 
          to="/upload" 
          onClick={() => setIsOpen(false)}
          className={`px-4 md:px-6 py-3 text-[0.9rem] font-medium flex items-center gap-3 md:border-l-[3px] ${location.pathname === '/upload' ? 'text-blue-600 bg-blue-50 md:border-blue-600' : 'text-slate-500 border-transparent hover:bg-slate-50'}`}
        >
          <UploadIcon className="w-[18px] h-[18px]" />
          Importer Excel
        </Link>
      </nav>
      <div className="hidden md:block mt-auto px-6 py-4 text-xs text-slate-500 bg-slate-100 rounded-md mx-4 mb-4">
        <strong className="text-slate-700">Statut de synchro :</strong> Stockage local actif
      </div>
    </aside>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col md:flex-row">
        <Navigation />
        <main className="flex-1 flex flex-col p-4 md:p-8 gap-4 md:gap-6 overflow-auto md:h-screen">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<Upload />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
