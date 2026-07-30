import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { LogIn } from 'lucide-react';
import { UserRole } from '../../types';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [username, setUsername] = useState('cat_admin');
  const [password, setPassword] = useState('password');
  const [selectedRole, setSelectedRole] = useState<UserRole>('ROLE_CAT_ADMIN');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login for boilerplate setup
    const mockUser = {
      id: 1,
      username,
      email: `${username}@catrent.com`,
      roles: [selectedRole],
    };
    login('mock_jwt_token_sample_catrent', mockUser);

    if (selectedRole === 'ROLE_CAT_ADMIN') navigate('/admin/dashboard');
    else if (selectedRole === 'ROLE_DEALER') navigate('/dealer/dashboard');
    else navigate('/customer/dashboard');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h2 className="text-xl font-extrabold text-white">Sign In to CATRENT</h2>
        <p className="text-xs text-cat-textMuted mt-1">Enter your platform credentials to access telemetry dashboard</p>
      </div>

      <div className="space-y-3">
        <label className="block text-xs font-semibold text-gray-300">Select Demo Role Mode</label>
        <div className="grid grid-cols-3 gap-2">
          {(['ROLE_CAT_ADMIN', 'ROLE_DEALER', 'ROLE_CUSTOMER'] as UserRole[]).map((roleKey) => (
            <button
              key={roleKey}
              type="button"
              onClick={() => {
                setSelectedRole(roleKey);
                if (roleKey === 'ROLE_CAT_ADMIN') setUsername('cat_admin');
                else if (roleKey === 'ROLE_DEALER') setUsername('cat_dealer');
                else setUsername('cat_customer');
              }}
              className={`px-2 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                selectedRole === roleKey
                  ? 'bg-cat-yellow text-cat-black border-cat-yellow'
                  : 'bg-cat-black text-gray-400 border-cat-border hover:border-gray-500'
              }`}
            >
              {roleKey.replace('ROLE_', '')}
            </button>
          ))}
        </div>
      </div>

      <Input
        label="Username / Email"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />

      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <Button type="submit" className="w-full">
        <LogIn className="w-4 h-4 mr-2" />
        Sign In
      </Button>

      <div className="text-center text-xs text-cat-textMuted pt-2">
        Don't have an account?{' '}
        <Link to="/register" className="text-cat-yellow hover:underline font-semibold">
          Register Here
        </Link>
      </div>
    </form>
  );
};
