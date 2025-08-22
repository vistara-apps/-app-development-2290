import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, TrendingUp, Plus, BarChart3, Coins } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Explore', icon: TrendingUp },
    { path: '/create', label: 'Launch ICO', icon: Plus },
    { path: '/staking', label: 'Staking', icon: Coins },
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  ];

  return (
    <nav className="fixed top-0 w-full bg-surface/80 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="gradient-text">PumpPalace</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                location.pathname === path
                  ? 'bg-primary text-white'
                  : 'text-muted hover:text-text hover:bg-bg'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </div>

        <ConnectButton />
      </div>
    </nav>
  );
};

export default Navbar;