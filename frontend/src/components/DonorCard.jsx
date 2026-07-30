import { MapPin, Calendar, Award, CheckCircle, Phone } from 'lucide-react';

const DonorCard = ({ donor }) => {
  const { name, bloodGroup, city, pincode, isAvailable, lastDonationDate, donationCount, verified, phone } = donor;
  
  const donorName = name || donor.userId?.name || 'Registered Donor';
  const contactPhone = phone || donor.userId?.phone || 'Contact via platform';

  const getBadge = (count) => {
    if (count >= 5) return '🥇 Champion';
    if (count >= 3) return '🥈 Regular';
    return '🥉 Starter';
  };

  const handleContact = () => {
    alert(`Contacting ${donorName}:\nPhone: ${contactPhone}\nCity: ${city}`);
  };

  return (
    <div className="glass-card rounded-xl p-6 relative group animate-fade-in-up">
      <div className="absolute top-4 right-4 flex items-center space-x-2">
        {verified && (
          <div className="bg-blue-500/20 text-blue-400 p-1 rounded-full" title="Verified Donor">
            <CheckCircle className="w-5 h-5" />
          </div>
        )}
        <div className="relative flex h-3 w-3" title={isAvailable ? 'Available' : 'Unavailable'}>
          <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${isAvailable ? 'pulse-dot-green' : 'pulse-dot-red'}`}></span>
          <span className={`relative inline-flex rounded-full h-3 w-3 ${isAvailable ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
        </div>
      </div>

      <div className="flex items-start space-x-4 mb-4">
        <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/20">
          <span className="text-2xl font-bold text-white">{bloodGroup}</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">{donorName}</h3>
          <div className="flex items-center text-slate-400 text-sm mt-1">
            <MapPin className="w-4 h-4 mr-1" />
            {city}, {pincode}
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between text-sm p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
          <span className="text-slate-400 flex items-center"><Calendar className="w-4 h-4 mr-2 text-slate-300"/> Last Donated</span>
          <span className="font-medium text-slate-200">{lastDonationDate ? new Date(lastDonationDate).toLocaleDateString() : 'Never'}</span>
        </div>
        <div className="flex items-center justify-between text-sm p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
          <span className="text-slate-400 flex items-center"><Award className="w-4 h-4 mr-2 text-amber-400"/> Badge</span>
          <span className="font-medium text-amber-400">{getBadge(donationCount || 0)}</span>
        </div>
      </div>

      <button 
        onClick={handleContact}
        disabled={!isAvailable}
        className={`w-full py-2.5 rounded-lg font-medium flex items-center justify-center transition-all ${
          isAvailable 
            ? 'bg-slate-700 hover:bg-slate-600 text-white hover:shadow-lg cursor-pointer' 
            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
        }`}
      >
        <Phone className="w-4 h-4 mr-2" />
        {isAvailable ? 'Contact Donor' : 'Currently Unavailable'}
      </button>
    </div>
  );
};

export default DonorCard;
