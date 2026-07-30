import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, Droplet, MapPin, Calendar, Loader2 } from 'lucide-react';
import { donors } from '../api';
import { AuthContext } from '../context/AuthContext';

const RegisterDonor = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    bloodGroup: '',
    city: '',
    pincode: '',
    age: '',
    lastDonationDate: '',
  });
  const [loading, setLoading] = useState(false);

  const isEligible = () => {
    if (!formData.age || parseInt(formData.age) < 18 || parseInt(formData.age) > 65) return false;
    if (formData.lastDonationDate) {
      const last = new Date(formData.lastDonationDate);
      const today = new Date();
      const diffMonths = (today.getFullYear() - last.getFullYear()) * 12 + (today.getMonth() - last.getMonth());
      if (diffMonths < 3) return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEligible()) return;
    
    setLoading(true);
    try {
      await donors.registerDonor(formData);
      alert('Successfully registered as a donor!');
      navigate('/dashboard');
      // reload window to update auth state context
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || 'Error registering as donor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="glass-card rounded-2xl p-8 animate-fade-in-up">
        <div className="flex items-center space-x-4 mb-8">
          <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
            <Droplet className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Become a Donor</h2>
            <p className="text-slate-400 text-sm">Join the network and start saving lives</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Blood Group</label>
              <select
                required
                value={formData.bloodGroup}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                className="w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none"
              >
                <option value="">Select Group</option>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Age</label>
              <div className="relative">
                <input
                  type="number"
                  required
                  min="18"
                  max="65"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none pr-10"
                  placeholder="Must be 18-65"
                />
                <div className="absolute right-3 top-3.5">
                  {formData.age && (
                    (parseInt(formData.age) >= 18 && parseInt(formData.age) <= 65) 
                      ? <CheckCircle className="w-5 h-5 text-emerald-500" /> 
                      : <XCircle className="w-5 h-5 text-red-500" />
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">City</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-slate-500" />
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-slate-700 rounded-xl bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="e.g. Mumbai"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Pincode</label>
              <input
                type="text"
                required
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                className="w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none"
                placeholder="6 digits"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-300 mb-2">Last Donation Date (Leave blank if never)</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 h-5 w-5 text-slate-500" />
                <input
                  type="date"
                  value={formData.lastDonationDate}
                  onChange={(e) => setFormData({ ...formData, lastDonationDate: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-slate-700 rounded-xl bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Eligibility Box */}
          <div className={`p-4 rounded-xl border ${isEligible() ? 'bg-emerald-500/10 border-emerald-500/30' : formData.age ? 'bg-red-500/10 border-red-500/30' : 'bg-slate-800/50 border-slate-700'}`}>
            <h4 className={`font-semibold flex items-center ${isEligible() ? 'text-emerald-400' : formData.age ? 'text-red-400' : 'text-slate-300'}`}>
              {isEligible() ? <CheckCircle className="w-5 h-5 mr-2" /> : formData.age ? <XCircle className="w-5 h-5 mr-2" /> : <div className="w-5 h-5 mr-2 rounded-full border-2 border-slate-500" />}
              {isEligible() ? 'You are eligible to donate!' : formData.age ? 'Currently Ineligible' : 'Check Eligibility'}
            </h4>
            <p className="text-sm text-slate-400 mt-1">
              Donors must be 18-65 years old and not have donated blood in the last 3 months.
            </p>
          </div>

          <button
            type="submit"
            disabled={!isEligible() || loading}
            className="w-full py-4 rounded-xl font-bold text-white bg-red-600 hover:bg-red-500 transition-all shadow-lg disabled:opacity-50 flex items-center justify-center"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Register Now'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterDonor;
