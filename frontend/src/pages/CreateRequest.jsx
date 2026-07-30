import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Loader2, MapPin } from 'lucide-react';
import { requests } from '../api';

const CreateRequest = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    bloodGroup: '',
    unitsNeeded: 1,
    city: '',
    pincode: '',
    urgency: 'moderate',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await requests.createRequest(formData);
      alert('Emergency request created successfully!');
      navigate('/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to create request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="glass-card rounded-2xl p-8 animate-fade-in-up border-t-4 border-red-500">
        <h2 className="text-2xl font-bold text-white mb-2">Create Emergency Request</h2>
        <p className="text-slate-400 mb-8">Broadcast your urgent blood requirement to nearby donors.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Blood Group Needed</label>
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
              <label className="block text-sm font-medium text-slate-300 mb-2">Units Required</label>
              <input
                type="number"
                required
                min="1"
                max="10"
                value={formData.unitsNeeded}
                onChange={(e) => setFormData({ ...formData, unitsNeeded: e.target.value })}
                className="w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none"
              />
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
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Pincode / Location Info</label>
              <input
                type="text"
                required
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                className="w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-3">Urgency Level</label>
            <div className="flex space-x-4">
              <label className={`flex-1 cursor-pointer p-4 rounded-xl border-2 text-center transition-all ${formData.urgency === 'moderate' ? 'border-amber-500 bg-amber-500/10 text-amber-400' : 'border-slate-700 bg-slate-800/50 text-slate-400'}`}>
                <input type="radio" className="hidden" name="urgency" value="moderate" checked={formData.urgency === 'moderate'} onChange={() => setFormData({...formData, urgency: 'moderate'})} />
                <span className="font-bold block">Moderate</span>
                <span className="text-xs opacity-70">Needed within 2-3 days</span>
              </label>
              <label className={`flex-1 cursor-pointer p-4 rounded-xl border-2 text-center transition-all ${formData.urgency === 'critical' ? 'border-red-500 bg-red-500/10 text-red-400' : 'border-slate-700 bg-slate-800/50 text-slate-400'}`}>
                <input type="radio" className="hidden" name="urgency" value="critical" checked={formData.urgency === 'critical'} onChange={() => setFormData({...formData, urgency: 'critical'})} />
                <span className="font-bold block flex items-center justify-center">
                  <span className="pulse-dot-red w-2 h-2 bg-red-500 rounded-full mr-2"></span> Critical
                </span>
                <span className="text-xs opacity-70">Needed immediately</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Message for Donors</label>
            <textarea
              required
              rows="3"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Provide hospital name and any other relevant details..."
              className="w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-900 text-white focus:ring-2 focus:ring-red-500 outline-none resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg flex items-center justify-center ${
              formData.urgency === 'critical' ? 'bg-red-600 hover:bg-red-500' : 'bg-slate-700 hover:bg-slate-600'
            } disabled:opacity-50`}
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
              <>
                <AlertCircle className="w-5 h-5 mr-2" />
                Broadcast Request
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateRequest;
