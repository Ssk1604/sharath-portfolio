import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { loginAdmin } from '../services/auth';

export default function AdminLogin({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await loginAdmin(email, password);
      onLoginSuccess(user);
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060d1a] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0b1528] border border-[#273651] rounded-lg shadow-2xl p-8 text-[#F5F2EA]">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#AAB5C8] hover:text-[#D4AF62] mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Portfolio
          </Link>

          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-[#060d1a] border border-[#D4AF62]/40 rounded-md">
              <Lock className="w-4 h-4 text-[#D4AF62]" />
            </div>
            <h1 className="font-display text-xl font-bold text-[#F5F2EA]">Portfolio Admin CMS</h1>
          </div>
          <p className="text-sm text-[#AAB5C8]">
            Sign in with your administrator credentials to manage portfolio content.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 px-3.5 py-2.5 text-xs bg-red-950/50 border border-red-800/70 text-red-200 rounded-md"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-mono uppercase tracking-wider text-[#D4AF62] mb-1.5"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@sharath.dev"
              className="w-full px-3 py-2 text-sm bg-[#060d1a] border border-[#273651] focus:border-[#D4AF62] rounded-md text-[#F5F2EA] placeholder-[#AAB5C8]/45 focus:outline-none transition-colors"
              autoComplete="email"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-mono uppercase tracking-wider text-[#D4AF62] mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-3 py-2 text-sm bg-[#060d1a] border border-[#273651] focus:border-[#D4AF62] rounded-md text-[#F5F2EA] placeholder-[#AAB5C8]/45 focus:outline-none transition-colors"
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 text-sm font-semibold bg-[#D4AF62] hover:bg-[#E8CD91] text-[#060d1a] rounded-md transition-colors cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
