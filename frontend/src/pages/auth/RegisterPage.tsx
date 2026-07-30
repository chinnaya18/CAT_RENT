import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { UserPlus } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<'CUSTOMER' | 'DEALER'>('CUSTOMER');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Boilerplate navigation redirect
    navigate('/login');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h2 className="text-xl font-extrabold text-white">Create Account</h2>
        <p className="text-xs text-cat-textMuted mt-1">Join CATRENT Smart Rental Platform</p>
      </div>

      <div className="flex bg-cat-black p-1 border border-cat-border rounded-lg">
        <button
          type="button"
          onClick={() => setRole('CUSTOMER')}
          className={`flex-1 py-1.5 text-xs font-bold rounded ${
            role === 'CUSTOMER' ? 'bg-cat-yellow text-cat-black' : 'text-gray-400'
          }`}
        >
          Rental Customer
        </button>
        <button
          type="button"
          onClick={() => setRole('DEALER')}
          className={`flex-1 py-1.5 text-xs font-bold rounded ${
            role === 'DEALER' ? 'bg-cat-yellow text-cat-black' : 'text-gray-400'
          }`}
        >
          CAT Dealer
        </button>
      </div>

      <Input label="Username" placeholder="johndoe" required />
      <Input label="Email Address" type="email" placeholder="john@company.com" required />
      <Input label="Password" type="password" required />

      {role === 'CUSTOMER' ? (
        <Input label="Company Name" placeholder="Excavation Contractors Inc" />
      ) : (
        <Input label="Dealership Name" placeholder="CAT Heavy Machinery Dealership" />
      )}

      <Button type="submit" className="w-full">
        <UserPlus className="w-4 h-4 mr-2" />
        Register
      </Button>

      <div className="text-center text-xs text-cat-textMuted pt-2">
        Already have an account?{' '}
        <Link to="/login" className="text-cat-yellow hover:underline font-semibold">
          Login Here
        </Link>
      </div>
    </form>
  );
};
