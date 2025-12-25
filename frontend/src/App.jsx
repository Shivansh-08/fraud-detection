import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { io } from 'socket.io-client';
import { addTransaction, setConnectionStatus } from './store/transactionSlice';
import { Activity, AlertTriangle, DollarSign, ShieldCheck, LogOut, Volume2, VolumeX, Lock, Unlock } from 'lucide-react';

// Components
import StatCard from './components/StatCard';
import RiskChart from './components/RiskChart';
import TransactionTable from './components/TransactionTable';
import Login from './components/Login';

const socket = io('http://localhost:5000'); 

// --- DASHBOARD COMPONENT ---
const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { stats, isConnected } = useSelector((state) => state.data);
  
  const [isMuted, setIsMuted] = useState(false);
  const [isLockdown, setIsLockdown] = useState(false);
  
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/'); 
  }, [navigate]);

  // Voice Engine
  const speakAlert = (transaction) => {
    if (!isMuted && !isLockdown && transaction.riskScore > 80) {
      window.speechSynthesis.cancel(); 
      const text = `Critical Alert! Fraud in ${transaction.location}.`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0; 
      utterance.pitch = 1.1;
      
      // Try to find a good voice
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(v => v.name.includes('Google') || v.name.includes('Female'));
      if(preferred) utterance.voice = preferred;

      window.speechSynthesis.speak(utterance);
    }
  };

  // --- NEW: HANDLE KILL SWITCH CLICK ---
  const toggleLockdown = () => {
    const newStatus = !isLockdown;
    setIsLockdown(newStatus); // Update local state immediately for UI
    
    // SEND SIGNAL TO SERVER 📡
    socket.emit('toggleLockdown', newStatus);
  };

  useEffect(() => {
    // 1. Listen for Server Status (Syncs all tabs)
    socket.on('lockdownStatus', (status) => {
      setIsLockdown(status);
    });

    socket.on('connect', () => dispatch(setConnectionStatus(true)));
    socket.on('disconnect', () => dispatch(setConnectionStatus(false)));
    
    socket.on('newTransaction', (data) => {
      dispatch(addTransaction(data));
      speakAlert(data);
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('newTransaction');
      socket.off('lockdownStatus');
      window.speechSynthesis.cancel();
    };
  }, [dispatch, isMuted, isLockdown]); 

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 p-6 font-sans ${
      isLockdown ? 'bg-red-950' : 'bg-slate-900'
    } text-slate-200`}>
      
      {/* EMERGENCY BANNER */}
      {isLockdown && (
        <div className="fixed top-0 left-0 w-full bg-red-600 text-white text-center font-bold py-2 z-50 animate-pulse tracking-widest shadow-xl">
          ⚠️ SYSTEM LOCKDOWN INITIATED - ALL GATEWAYS CLOSED ⚠️
        </div>
      )}

      <header className={`max-w-7xl mx-auto mb-8 flex justify-between items-center ${isLockdown ? 'mt-10' : ''}`}>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <ShieldCheck className={isLockdown ? "text-red-500" : "text-blue-500"} size={32} />
            FraudGuard <span className={isLockdown ? "text-red-500" : "text-blue-500"}>AI</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">Real-Time Financial Security Monitoring</p>
        </div>
        
        <div className="flex items-center gap-4">
          
          {/* LOCKDOWN BUTTON */}
          <button 
            onClick={toggleLockdown} 
            className={`flex items-center gap-2 px-6 py-2 rounded-full border font-bold transition-all shadow-lg ${
              isLockdown 
                ? 'bg-red-500 text-white border-red-400 animate-bounce' 
                : 'bg-slate-800 border-red-500/50 text-red-400 hover:bg-red-500 hover:text-white'
            }`}
          >
            {isLockdown ? <Lock size={18} /> : <Unlock size={18} />}
            {isLockdown ? "UNLOCK SYSTEM" : "KILL SWITCH"}
          </button>

          <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${
            isConnected ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 text-red-400'
          }`}>
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
            <span className="text-sm font-bold">{isConnected ? 'ONLINE' : 'OFFLINE'}</span>
          </div>

          <button 
            onClick={() => setIsMuted(!isMuted)}
            className={`p-2 rounded-lg border transition-colors ${
              isMuted ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>

          <button onClick={handleLogout} className="p-2 bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-lg">
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto space-y-6">
        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Transactions" value={stats.total} icon={Activity} color={isLockdown ? "red" : "blue"} />
          <StatCard title="Volume Processed" value={`$${stats.totalVolume.toLocaleString()}`} icon={DollarSign} color={isLockdown ? "red" : "emerald"} />
          <StatCard title="Fraud Detected" value={stats.fraud} icon={AlertTriangle} color="red" />
        </div>

        {/* LAYOUT */}
        <div className="w-full mb-6">
          <RiskChart />
        </div>
        <div className="w-full">
          <TransactionTable />
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;