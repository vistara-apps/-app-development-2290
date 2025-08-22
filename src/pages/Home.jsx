import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Shield, Zap, Clock, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import { fetchICOs } from '../services/mockData';
import { formatDistance } from 'date-fns';

const Home = () => {
  const [featuredICOs, setFeaturedICOs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadICOs = async () => {
      try {
        const icos = await fetchICOs();
        setFeaturedICOs(icos.slice(0, 3));
      } catch (error) {
        console.error('Failed to load ICOs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadICOs();
  }, []);

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Automated Escrow',
      description: 'Secure smart contract management with automatic deployment and refunds'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'PUMP Staking',
      description: 'Stake PUMP tokens for exclusive tier access and rewards'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'DeFi Native',
      description: 'Built for degens with advanced DeFi mechanics and governance'
    }
  ];

  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
      <section className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            Your Degen-Native ICO Launchpad
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-7">
            Launch and manage token sales with DeFi integration, automated escrow, and PUMP token staking for the ultimate degen experience.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/create">
            <Button variant="primary" size="lg" className="w-full sm:w-auto">
              Launch Your ICO
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          <Link to="/staking">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Start Staking
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="space-y-12">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Why Choose PumpPalace?</h2>
          <p className="text-gray-600">Built by degens, for degens</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r from-accent to-primary text-white mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured ICOs */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured ICOs</h2>
          <Link to="/dashboard">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-2 bg-gray-200 rounded mb-2"></div>
                <div className="h-2 bg-gray-200 rounded w-2/3"></div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {featuredICOs.map((ico) => {
              const progress = (ico.currentRaised / ico.targetAmount) * 100;
              const timeLeft = formatDistance(ico.endDate, new Date(), { addSuffix: true });
              
              return (
                <Card key={ico.icoId} className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">{ico.tokenName}</h3>
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                        {ico.status}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {ico.description}
                    </p>

                    <div className="space-y-2">
                      <ProgressBar progress={progress} />
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>${ico.currentRaised.toLocaleString()} raised</span>
                        <span>${ico.targetAmount.toLocaleString()} goal</span>
                      </div>
                    </div>

                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>Ends {timeLeft}</span>
                    </div>

                    <Link to={`/ico/${ico.icoId}`}>
                      <Button variant="primary" className="w-full">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="gradient-bg rounded-lg p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Launch?</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Join the degen revolution and launch your token with automated escrow, 
          staking tiers, and built-in refund mechanisms.
        </p>
        <Link to="/create">
          <Button variant="primary" size="lg">
            Get Started Now
          </Button>
        </Link>
      </section>
    </div>
  );
};

export default Home;