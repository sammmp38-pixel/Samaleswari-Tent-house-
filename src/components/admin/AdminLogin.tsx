import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { Loader2 } from 'lucide-react';

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4">
      <div className="bg-surface-container-lowest p-8 border border-primary/20 max-w-md w-full shadow-lg">
        <h1 className="font-headline-lg text-primary mb-6 text-center italic">
          {isSignUp ? 'Create Admin Account' : 'Admin Login'}
        </h1>
        
        {error && <div className="bg-error-container text-on-error-container p-4 mb-6 rounded-md font-body-md">{error}</div>}

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-2">
            <label className="font-label-md text-primary tracking-widest uppercase">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-primary/30 focus:border-primary py-2 px-0 outline-none font-body-md text-on-surface"
              required 
            />
          </div>
          
          <div className="space-y-2">
            <label className="font-label-md text-primary tracking-widest uppercase">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-primary/30 focus:border-primary py-2 px-0 outline-none font-body-md text-on-surface"
              required 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary text-on-primary py-4 font-label-lg tracking-[0.2em] uppercase hover:bg-primary/90 transition-all mt-4 disabled:opacity-50 flex justify-center items-center gap-2"
          >
            {loading && <Loader2 className="animate-spin" size={20} />}
            {isSignUp ? 'Create Account' : 'Login to Dashboard'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => setIsSignUp(!isSignUp)} 
            className="text-on-surface-variant text-body-sm hover:text-primary transition-colors underline decoration-transparent hover:decoration-primary underline-offset-4"
          >
            {isSignUp ? 'Already have an account? Login' : 'Need an account? Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
}
