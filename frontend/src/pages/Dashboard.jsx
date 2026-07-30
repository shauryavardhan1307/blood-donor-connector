import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, MapPin, Droplet, Users, Bell, Heart, RefreshCw } from 'lucide-react';
import DonorCard from '../components/DonorCard';
import RequestCard from '../components/RequestCard';
import { AuthContext } from '../context/AuthContext';
import { donors, requests } from '../api';

const Dashboard = () => {
  const { user, refreshProfile } = useContext(AuthContext);
  const [searchCity, setSearchCity] = useState('');
  const [searchBg, setSearchBg] = useState('');
  
  const [activeTab, setActiveTab] = useState('requests'); // requests, donors
  const [loading, setLoading] = useState(false);
  const [isToggling, setIsToggling] = useState(false);
  const [donorResults, setDonorResults] = useState([]);
  const [recentRequests, setRecentRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await requests.getRequests();
      setRecentRequests(res.data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchDonors = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setActiveTab('donors');
      const res = await donors.searchDonors({ city: searchCity, bloodGroup: searchBg });
      setDonorResults(res.data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRespond = async (id) => {
    try {
      await requests.respondToRequest(id);
      alert('Response sent! The requester has been notified.');
    } catch (error) {
      alert('Error responding to request.');
    }
  };

  const handleToggleAvailability = async () => {
    if (!user?.isDonor) return;
    try {
      setIsToggling(true);
      await donors.toggleAvailability();
      if (refreshProfile) await refreshProfile();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update availability status.');
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome, <span className="text-red-400">{user?.name}</span></h1>
          <p className="text-slate-400">Manage your donations and respond to emergencies.</p>
        </div>
        
        <div className="flex gap-3">
          {!user?.isDonor && (
            <Link to="/register-donor" className="px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-500 transition-colors shadow-lg shadow-red-500/20">
              Register as Donor
            </Link>
          )}
          <Link to="/create-request" className="px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-slate-700 hover:bg-slate-600 transition-all hover:-translate-y-0.5 flex items-center">
            <Plus className="w-4 h-4 mr-1" /> Request Blood
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className={`glass p-6 rounded-xl border-l-4 ${user?.isAvailable ? 'border-l-emerald-500' : 'border-l-slate-600'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 mb-1">Your Status</p>
              <h4 className="text-xl font-bold text-white mb-2">
                {user?.isDonor ? (user?.isAvailable ? 'Available to Donate' : 'Unavailable') : 'Not a Donor'}
              </h4>
              {user?.isDonor && (
                <button
                  onClick={handleToggleAvailability}
                  disabled={isToggling}
                  className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-md text-slate-200 flex items-center transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-3 h-3 mr-1 ${isToggling ? 'animate-spin' : ''}`} />
                  {user?.isAvailable ? 'Set Unavailable' : 'Set Available'}
                </button>
              )}
            </div>
            <div className={`p-3 rounded-lg ${user?.isAvailable ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
              <Droplet className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass p-6 rounded-xl border-l-4 border-l-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 mb-1">Active Requests</p>
              <h4 className="text-xl font-bold text-white">{recentRequests.filter(r => r.status === 'open').length} Nearby</h4>
            </div>
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-lg">
              <Bell className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="glass p-6 rounded-xl border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 mb-1">Donations</p>
              <h4 className="text-xl font-bold text-white">{user?.donationCount || 0} Times</h4>
            </div>
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-lg">
              <Heart className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="glass-card rounded-2xl p-6 mb-10">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center">
          <Search className="w-5 h-5 mr-2 text-slate-400" /> Search Donors
        </h3>
        <form onSubmit={handleSearchDonors} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <select
              value={searchBg}
              onChange={(e) => setSearchBg(e.target.value)}
              className="w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none"
            >
              <option value="">Any Blood Group</option>
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>
          <div>
            <div className="relative">
              <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-slate-500" />
              <input
                type="text"
                placeholder="City or Pincode"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-700 rounded-xl bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl font-bold text-white bg-red-600 hover:bg-red-500 transition-all shadow-lg"
          >
            Search
          </button>
        </form>
      </div>

      {/* Content Tabs */}
      <div className="flex space-x-4 mb-6 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('requests')}
          className={`pb-2 text-lg font-medium transition-colors ${
            activeTab === 'requests' ? 'text-red-400 border-b-2 border-red-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Emergency Requests
        </button>
        <button
          onClick={() => setActiveTab('donors')}
          className={`pb-2 text-lg font-medium transition-colors ${
            activeTab === 'donors' ? 'text-red-400 border-b-2 border-red-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Donor Search Results
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTab === 'requests' && recentRequests.length > 0 && (
            recentRequests.map(req => (
              <RequestCard key={req._id || req.id} request={req} onRespond={handleRespond} />
            ))
          )}
          
          {activeTab === 'requests' && recentRequests.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-500">
              No active emergency requests found.
            </div>
          )}

          {activeTab === 'donors' && donorResults.length > 0 && (
            donorResults.map(donor => (
              <DonorCard key={donor._id || donor.id} donor={donor} />
            ))
          )}

          {activeTab === 'donors' && donorResults.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-500">
              No donors found matching your search. Try adjusting criteria.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
