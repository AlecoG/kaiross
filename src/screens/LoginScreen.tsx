import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { KairosLogo } from '../components/KairosLogo';

export const LoginScreen: React.FC = () => {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch {
      setError('Credenciales incorrectas. Verifica tu email y contraseña.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center py-20 px-5 bg-[#fafaf4]">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <KairosLogo className="h-16 text-[#384532] mx-auto mb-6" />
          <h1 className="font-headline text-[32px] text-[#384532] font-bold">Acceso Administración</h1>
          <p className="text-[#444841] mt-2">Ingresa con tus credenciales de administrador.</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#c5c8be]/40">
          {error && (
            <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3.5 text-[#1a1c19] focus:outline-none focus:border-[#384532]"
                required
              />
            </div>
            <div>
              <label className="block font-label text-xs uppercase tracking-wider text-[#645e52] mb-2">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#f4f4ee] border border-[#c5c8be] rounded-xl p-3.5 text-[#1a1c19] focus:outline-none focus:border-[#384532]"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#384532] text-white py-4 rounded-full font-label text-sm uppercase tracking-widest hover:bg-[#3b4433] transition-all disabled:opacity-60 active:scale-95"
            >
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};
