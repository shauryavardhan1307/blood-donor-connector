import { Link } from 'react-router-dom';
import { Droplet, Heart, Shield, Activity, Users, MapPin, ArrowRight } from 'lucide-react';
import BloodCompatibility from '../components/BloodCompatibility';

const Home = () => {
  const stats = [
    { label: 'Donors Registered', value: '10,000+', icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Lives Saved', value: '25,000+', icon: Heart, color: 'text-red-400', bg: 'bg-red-500/10' },
    { label: 'Cities Covered', value: '50+', icon: MapPin, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  ];

  const features = [
    {
      title: 'Real-time Matching',
      description: 'Our algorithm instantly connects patients with eligible blood donors in their vicinity.',
      icon: Activity,
    },
    {
      title: 'Verified Donors',
      description: 'Every donor profile is verified to ensure safety and reliability in critical moments.',
      icon: Shield,
    },
    {
      title: 'Emergency Requests',
      description: 'Broadcast urgent blood requirements and get instant notifications to nearby donors.',
      icon: Droplet,
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[120px] animate-blob"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-blob" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center mt-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700 backdrop-blur-sm mb-8 animate-fade-in-up">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="text-sm font-medium text-slate-300">Urgent requests are active now in your area</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Save Lives,<br className="hidden md:block" />
            <span className="text-gradient">One Drop at a Time</span>
          </h1>
          
          <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Join the largest community of blood donors. Connect, coordinate, and contribute to saving lives when every second counts.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/register" className="w-full sm:w-auto px-8 py-4 rounded-xl text-lg font-bold text-white bg-red-600 hover:bg-red-500 shadow-lg shadow-red-500/30 transition-all hover:-translate-y-1 flex items-center justify-center">
              Register as Donor <Heart className="ml-2 w-5 h-5" />
            </Link>
            <Link to="/map" className="w-full sm:w-auto px-8 py-4 rounded-xl text-lg font-bold text-white glass-card hover:bg-slate-800 transition-all hover:-translate-y-1 flex items-center justify-center">
              Find Donors Near Me <MapPin className="ml-2 w-5 h-5 text-red-400" />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="border-y border-slate-800 bg-slate-900/50 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="glass p-6 rounded-2xl border border-slate-800 transform hover:scale-105 transition-transform duration-300">
                  <div className={`mx-auto w-16 h-16 ${stat.bg} rounded-full flex items-center justify-center mb-4`}>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <h3 className="text-4xl font-extrabold text-white mb-2">{stat.value}</h3>
                  <p className="text-slate-400 font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose BloodLink?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">We've built a platform that removes the friction from blood donation and emergency requests.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="glass-card p-8 rounded-2xl group">
                  <div className="w-14 h-14 bg-red-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                    <Icon className="w-7 h-7 text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Compatibility Chart Section */}
      <div className="py-24 bg-slate-900/50 border-t border-slate-800 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Know Your Blood Type</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Understanding blood compatibility is crucial for both donors and recipients.</p>
          </div>
          <BloodCompatibility />
        </div>
      </div>

      {/* CTA Footer */}
      <div className="py-20 relative z-10 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to make a difference?</h2>
          <p className="text-xl text-slate-400 mb-10">Your one donation can save up to three lives.</p>
          <Link to="/register" className="inline-flex items-center px-8 py-4 rounded-xl text-lg font-bold text-white bg-gradient-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 shadow-lg shadow-red-500/30 transition-all hover:-translate-y-1">
            Join the Network Now <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
