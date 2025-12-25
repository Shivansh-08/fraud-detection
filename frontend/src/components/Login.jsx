import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, User } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // 1. Send credentials to Backend
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        username,
        password,
      });
      
      // 2. If success, save the "Key Card" (Token)
      localStorage.setItem('token', res.data.token);
      
      // 3. Go to Dashboard
      navigate('/dashboard');
    } catch (err) {
      setError(true); // Show error message if login fails
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden">
        
        {/* Background Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-2 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />

        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-blue-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-500/20">
            <ShieldCheck size={40} className="text-blue-500" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">System Access</h1>
          <p className="text-slate-400 text-sm mt-2">Restricted Area. Authorized Personnel Only.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          
          {/* Username Input */}
          <div>
            <label className="block text-slate-400 text-xs uppercase font-bold mb-2">Officer ID</label>
            <div className="relative">
              <input 
                type="text" 
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 pl-10 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <User className="absolute left-3 top-3 text-slate-500" size={18} />
            </div>
          </div>
          
          {/* Password Input */}
          <div>
            <label className="block text-slate-400 text-xs uppercase font-bold mb-2">Passcode</label>
            <div className="relative">
              <input 
                type="password" 
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 pl-10 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Lock className="absolute left-3 top-3 text-slate-500" size={18} />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-lg text-center animate-pulse">
              ⛔ Access Denied: Invalid Credentials
            </div>
          )}

          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]"
          >
            AUTHENTICATE
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-600 text-xs">
            Connection Secured via 256-bit Encryption
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;