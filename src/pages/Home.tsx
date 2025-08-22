import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import { mockICOs } from '../data/mockData';
import { TrendingUp, Clock, Users, Target, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const Home = () => {
  const [filter, setFilter] = useState<'all' | 'active' | 'upcoming' | 'completed'>('all');

  const filteredICOs = mockICOs.filter(ico => filter === 'all' || ico.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'upcoming': return 'text-blue-600 bg-blue-100';
      case 'completed': return 'text-gray-600 bg-gray-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-5 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            Your Degen-Native ICO Launchpad
          </h1>
          <p className="text-xl text-muted mb-8 max-w-2xl mx-auto">
            Launch, manage, and invest in token sales with automated escrow, PUMP staking tiers, 
            and built-in refund mechanisms. Built by degens, for degens.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/create">
              <Button size="lg" className="w-full sm:w-auto">
                Launch Your ICO
              </Button>
            </Link>
            <Link to="/staking">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Start Staking PUMP
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-5 bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { label: 'Total ICOs Launched', value: '24', icon: TrendingUp },
              { label: 'Total Raised', value: '$5.2M', icon: Target },
              { label: 'Active Projects', value: '12', icon: Clock },
              { label: 'Degen Investors', value: '1,337', icon: Users },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="text-center">
                <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-text mb-2">{value}</div>
                <div className="text-sm text-muted">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ICO Listings */}
      <section className="py-16 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold mb-4 sm:mb-0">Active ICOs</h2>
            <div className="flex gap-2">
              {(['all', 'active', 'upcoming', 'completed'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === status
                      ? 'bg-primary text-white'
                      : 'bg-surface text-muted hover:text-text border border-border'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredICOs.map((ico) => (
              <Card key={ico.icoId} hoverable className="overflow-hidden">
                <Link to={`/ico/${ico.icoId}`}>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold text-text">
                        {ico.tokenName} ({ico.tokenSymbol})
                      </h3>
                      <span className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(ico.status)}`}>
                        {ico.status}
                      </span>
                    </div>

                    <p className="text-sm text-muted mb-4">
                      {ico.description}
                    </p>

                    <div className="space-y-3">
                      <ProgressBar
                        value={ico.raisedAmount}
                        max={ico.targetAmount}
                        label="Progress"
                      />

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1 text-muted">
                          <Calendar className="w-4 h-4" />
                          <span>Ends {format(new Date(ico.endDate), 'MMM dd')}</span>
                        </div>
                        <span className="font-medium text-text">
                          ${ico.raisedAmount.toLocaleString()} / ${ico.targetAmount.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>

          {filteredICOs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted">No ICOs found for the selected filter.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;