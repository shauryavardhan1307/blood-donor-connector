import { useState } from 'react';

const compatibilityMatrix = {
  'A+':  { donate: ['A+', 'AB+'], receive: ['A+', 'A-', 'O+', 'O-'] },
  'O+':  { donate: ['O+', 'A+', 'B+', 'AB+'], receive: ['O+', 'O-'] },
  'B+':  { donate: ['B+', 'AB+'], receive: ['B+', 'B-', 'O+', 'O-'] },
  'AB+': { donate: ['AB+'], receive: ['A+', 'O+', 'B+', 'AB+', 'A-', 'O-', 'B-', 'AB-'] },
  'A-':  { donate: ['A+', 'A-', 'AB+', 'AB-'], receive: ['A-', 'O-'] },
  'O-':  { donate: ['A+', 'O+', 'B+', 'AB+', 'A-', 'O-', 'B-', 'AB-'], receive: ['O-'] },
  'B-':  { donate: ['B+', 'B-', 'AB+', 'AB-'], receive: ['B-', 'O-'] },
  'AB-': { donate: ['AB+', 'AB-'], receive: ['AB-', 'A-', 'B-', 'O-'] }
};

const BloodCompatibility = () => {
  const [selectedGroup, setSelectedGroup] = useState('O+');

  return (
    <div className="glass-card rounded-2xl p-6 lg:p-8">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
        <span className="text-gradient">Blood Compatibility Chart</span>
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="col-span-1">
          <p className="text-slate-400 mb-4 text-sm">Select a blood group to see compatibility:</p>
          <div className="grid grid-cols-4 md:grid-cols-2 gap-3">
            {Object.keys(compatibilityMatrix).map((group) => (
              <button
                key={group}
                onClick={() => setSelectedGroup(group)}
                className={`py-3 rounded-xl font-bold text-lg transition-all ${
                  selectedGroup === group 
                    ? 'bg-red-600 text-white shadow-lg shadow-red-500/30 scale-105' 
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 space-y-6">
          <div className="glass p-6 rounded-xl border border-emerald-500/20">
            <h4 className="text-emerald-400 font-semibold mb-3 flex items-center">
              Can Donate To
            </h4>
            <div className="flex flex-wrap gap-2">
              {compatibilityMatrix[selectedGroup].donate.map(g => (
                <span key={`d-${g}`} className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-lg font-bold">
                  {g}
                </span>
              ))}
            </div>
          </div>

          <div className="glass p-6 rounded-xl border border-blue-500/20">
            <h4 className="text-blue-400 font-semibold mb-3 flex items-center">
              Can Receive From
            </h4>
            <div className="flex flex-wrap gap-2">
              {compatibilityMatrix[selectedGroup].receive.map(g => (
                <span key={`r-${g}`} className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-lg font-bold">
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BloodCompatibility;
