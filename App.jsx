import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ResultDetail from './pages/ResultDetail';
import History from './pages/History';
import Statistics from './pages/Statistics';
import Benchmark from './pages/Benchmark';
import Methodology from './pages/Methodology';
import About from './pages/About';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />
      <div className="flex-1 w-full flex">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 min-w-0 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/verification/:id" element={<ResultDetail />} />
            <Route path="/history" element={<History />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/evaluation" element={<Benchmark />} />
            <Route path="/benchmark" element={<Benchmark />} />
            <Route path="/methodology" element={<Methodology />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
