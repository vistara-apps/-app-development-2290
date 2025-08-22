import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import { mockICOs, mockContributions } from '../data/mockData';
import { 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Users, 
  Plus,
  ExternalLink,
  RefreshCw
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<'created' | 'contributed'>('created');

  const userCreatedICOs = mockICOs.slice(0, 2);
  const userContributions = mockContributions;

  const totalRaised = userCreatedICOs.reduce((sum, ico) => sum + ico.raisedAmount, 0);
  const totalInvested = userContributions.reduce((sum, contribution) => sum + contribution.amount, 0);

  return (
    <div className="min-h-screen py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Dashboard</h1>
            <p className="text-muted">Manage your ICOs and track your investments</p>
          </div>
          <Link to="/create">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Launch New ICO
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted">ICOs Created</p>
                <p className="text-2xl font-bold text-text">{userCreatedICOs.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted">Total Raised</p>
                <p className="text-2xl font-bold text-text">${totalRaised.toLocaleString()}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted">Contributions</p>
                <p className="text-2xl font-bold text-text">{userContributions.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted">Total Invested</p>
                <p className="text-2xl font-bold text-text">${totalInvested.toLocaleString()}</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex gap-1 mb-6">
          {[
            { key: 'created', label: 'My ICOs' },
            { key: 'contributed', label: 'My Investments' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === key
                  ? 'bg-primary text-white'
                  : 'text-muted hover:text-text hover:bg-bg'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === 'created' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Your ICOs</h2>
              <Button variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>

            {userCreatedICOs.length === 0 ? (
              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-muted/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-muted" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No ICOs Created</h3>
                <p className="text-muted mb-4">
                  Launch your first ICO to start raising funds for your project.
                </p>
                <Link to="/create">
                  <Button>Create Your First ICO</Button>
                </Link>
              </Card>
            ) : (
              <div className="grid gap-6">
                {userCreatedICOs.map((ico) => (
                  <Card key={ico.icoId} className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-xl font-semibold">
                            {ico.tokenName} ({ico.tokenSymbol})
                          </h3>
                          <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                            ico.status === 'active' ? 'bg-green-100 text-green-700' :
                            ico.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                            ico.status === 'completed' ? 'bg-gray-100 text-gray-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {ico.status.toUpperCase()}
                          </span>
                        </div>

                        <p className="text-muted mb-4">{ico.description}</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-muted">Raised</p>
                            <p className="font-semibold">${ico.raisedAmount.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted">Target</p>
                            <p className="font-semibold">${ico.targetAmount.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted">Start Date</p>
                            <p className="font-semibold">{format(new Date(ico.startDate), 'MMM dd')}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted">End Date</p>
                            <p className="font-semibold">{format(new Date(ico.endDate), 'MMM dd')}</p>
                          </div>
                        </div>

                        <ProgressBar
                          value={ico.raisedAmount}
                          max={ico.targetAmount}
                          className="mb-4"
                        />
                      </div>

                      <div className="flex flex-col gap-2 lg:w-48">
                        <Link to={`/ico/${ico.icoId}`}>
                          <Button variant="outline" size="sm" className="w-full">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm" className="w-full">
                          Manage
                        </Button>
                        {ico.status === 'failed' && (
                          <Button variant="secondary" size="sm" className="w-full">
                            Process Refunds
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'contributed' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Your Investments</h2>

            {userContributions.length === 0 ? (
              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-muted/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-muted" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No Investments Yet</h3>
                <p className="text-muted mb-4">
                  Browse active ICOs and start investing in promising projects.
                </p>
                <Link to="/">
                  <Button>Explore ICOs</Button>
                </Link>
              </Card>
            ) : (
              <div className="space-y-4">
                {userContributions.map((contribution) => {
                  const ico = mockICOs.find(ico => ico.icoId === contribution.icoId);
                  return (
                    <Card key={contribution.contributionId} className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg mb-1">
                            {ico?.tokenName} ({ico?.tokenSymbol})
                          </h3>
                          <p className="text-muted mb-3">
                            Contributed {contribution.amount} {contribution.tokenType} on{' '}
                            {format(new Date(contribution.timestamp), 'MMM dd, yyyy')}
                          </p>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="font-mono">{contribution.transactionHash}</span>
                            <ExternalLink className="w-4 h-4 text-primary cursor-pointer" />
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-text">
                            ${contribution.amount.toLocaleString()}
                          </p>
                          <p className="text-sm text-muted">{contribution.tokenType}</p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;