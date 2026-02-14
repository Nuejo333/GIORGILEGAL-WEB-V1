import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Lock } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await login(email, password);
    if (!error) {
      navigate('/admin');
    } else {
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-paper flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-white border border-neutral-200 p-8 shadow-lg">
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-neutral-100 rounded-full mb-4">
            <Lock className="w-6 h-6 text-neutral-600" />
          </div>
          <h1 className="font-serif text-3xl text-ink">Admin Portal</h1>
          <p className="font-sans text-xs tracking-widest text-neutral-400 mt-2 uppercase">Restricted Access</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-sans text-xs font-bold uppercase tracking-widest mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-neutral-200 focus:outline-none focus:border-black transition-colors font-serif"
              placeholder="admin@example.com"
            />
          </div>
          <div>
            <label className="block font-sans text-xs font-bold uppercase tracking-widest mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-neutral-200 focus:outline-none focus:border-black transition-colors font-serif"
              placeholder="Enter password..."
            />
          </div>

          {error && <p className="text-red-500 font-sans text-xs">{error}</p>}

          <button
            type="submit"
            className="w-full py-4 bg-ink text-paper font-sans text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors"
          >
            Authenticate
          </button>
        </form>

        <div className="mt-8 text-center">
          <button onClick={() => navigate('/')} className="font-serif italic text-neutral-400 hover:text-black transition-colors">Return to Site</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
