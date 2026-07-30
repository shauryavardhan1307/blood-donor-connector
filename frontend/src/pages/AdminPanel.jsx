import { useState, useEffect } from 'react';
import { ShieldCheck, XCircle, CheckCircle } from 'lucide-react';
import api from '../api';

const AdminPanel = () => {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/donors');
      // For demo, if endpoint fails, populate dummy data
      setDonors(res.data || []);
    } catch (error) {
      console.log('Using dummy data for admin panel preview');
      setDonors([
        { _id: '1', name: 'John Doe', bloodGroup: 'A+', city: 'Mumbai', verified: false },
        { _id: '2', name: 'Jane Smith', bloodGroup: 'O-', city: 'Delhi', verified: true },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (id, status) => {
    try {
      // await api.put(`/admin/donors/${id}/verify`, { verified: status });
      setDonors(donors.map(d => d._id === id ? { ...d, verified: status } : d));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 flex items-center">
        <ShieldCheck className="w-8 h-8 text-red-500 mr-3" />
        <h1 className="text-3xl font-bold text-white">Admin Control Panel</h1>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Donor Verification</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400">
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Blood Group</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {donors.map((donor) => (
                <tr key={donor._id} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                  <td className="py-4 px-4 text-white font-medium">{donor.name}</td>
                  <td className="py-4 px-4"><span className="px-2 py-1 bg-red-500/20 text-red-400 rounded-md font-bold">{donor.bloodGroup}</span></td>
                  <td className="py-4 px-4 text-slate-300">{donor.city}</td>
                  <td className="py-4 px-4">
                    {donor.verified ? (
                      <span className="flex items-center text-emerald-400 text-sm"><CheckCircle className="w-4 h-4 mr-1"/> Verified</span>
                    ) : (
                      <span className="flex items-center text-amber-400 text-sm"><XCircle className="w-4 h-4 mr-1"/> Pending</span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    {!donor.verified ? (
                      <button onClick={() => handleVerify(donor._id, true)} className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-sm transition-colors">Verify</button>
                    ) : (
                      <button onClick={() => handleVerify(donor._id, false)} className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white rounded text-sm transition-colors">Unverify</button>
                    )}
                  </td>
                </tr>
              ))}
              {donors.length === 0 && !loading && (
                <tr><td colSpan="5" className="py-8 text-center text-slate-500">No donors found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
