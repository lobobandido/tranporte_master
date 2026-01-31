
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Truck, Lock, User as UserIcon, ShieldAlert } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Pre-defined users based on prompt request
    const users = [
      { id: '1', email: 'admin@logistics.com', password: 'admin123', name: 'Administrador Maestro', role: UserRole.ADMIN },
      { id: '2', email: 'user@logistics.com', password: 'user123', name: 'Supervisor de Patio', role: UserRole.SUPERVISOR }
    ];

    const userMatch = users.find(u => u.email === email && u.password === password);
    
    if (userMatch) {
      onLogin(userMatch);
    } else {
      setError('Credenciales incorrectas. Intente de nuevo.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -ml-48 -mb-48"></div>

      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden relative z-10 p-8 md:p-12 space-y-8 animate-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center space-y-4">
          <div className="bg-blue-600 p-4 rounded-2xl shadow-xl shadow-blue-100">
            <Truck className="w-10 h-10 text-white" />
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">LogiCheck</h1>
            <p className="text-slate-500 mt-1 font-medium">Control de Patio & Inspecciones</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl flex items-center space-x-2 text-sm border border-red-100 animate-in shake duration-300">
              <ShieldAlert className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Correo Electrónico</label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="email"
                placeholder="ej: admin@logistics.com"
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-100 hover:shadow-blue-200 transition-all active:scale-[0.98]"
          >
            Acceder al Sistema
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100">
          <p className="text-center text-xs font-medium text-slate-400">
            Pruebe con: 
            <br/> 
            <span className="text-slate-500">admin@logistics.com / admin123</span>
            <br/>
            <span className="text-slate-500">user@logistics.com / user123</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
