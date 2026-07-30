import { AlertCircle, Clock, MapPin, Droplet, CheckCircle } from 'lucide-react';

const RequestCard = ({ request, onRespond }) => {
  const { bloodGroup, unitsNeeded, units, city, urgency, status, message, createdAt, requesterName } = request;

  const isCritical = urgency === 'critical';
  const isFulfilled = status === 'fulfilled';
  const displayUnits = unitsNeeded || units || 1;
  const displayName = requesterName || 'Emergency Patient';

  return (
    <div className={`glass-card rounded-xl p-6 relative overflow-hidden animate-fade-in-up border-l-4 ${isCritical ? 'border-l-red-500' : 'border-l-amber-500'} ${isFulfilled ? 'border-l-emerald-500 opacity-70' : ''}`}>
      {isCritical && !isFulfilled && (
        <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-lg flex items-center">
          <span className="pulse-dot-red mr-2 inline-block w-2 h-2 rounded-full bg-white"></span>
          CRITICAL
        </div>
      )}
      
      {isFulfilled && (
        <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-lg flex items-center">
          <CheckCircle className="w-3 h-3 mr-1" />
          FULFILLED
        </div>
      )}

      <div className="flex justify-between items-start mb-4 mt-2">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center">
            {displayName} needs Blood
          </h3>
          <div className="flex items-center text-slate-400 text-sm mt-1">
            <MapPin className="w-4 h-4 mr-1 text-slate-500" />
            {city}
          </div>
        </div>
        <div className="flex-shrink-0 text-center">
          <div className="w-14 h-14 bg-slate-800 rounded-full border-2 border-red-500/50 flex items-center justify-center mb-1">
            <span className="text-xl font-bold text-red-500">{bloodGroup}</span>
          </div>
          <span className="text-xs font-medium text-slate-400">{displayUnits} Units</span>
        </div>
      </div>

      <p className="text-slate-300 text-sm mb-5 bg-slate-800/40 p-3 rounded-lg border border-slate-700/50 line-clamp-2">
        "{message || 'Urgent requirement for blood.'}"
      </p>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center text-xs text-slate-500">
          <Clock className="w-3.5 h-3.5 mr-1" />
          {createdAt ? new Date(createdAt).toLocaleDateString() : 'Just now'}
        </div>
        
        {!isFulfilled && (
          <button 
            onClick={() => onRespond(request._id || request.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg hover:-translate-y-0.5 ${
              isCritical 
                ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/20' 
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20'
            }`}
          >
            Respond Now
          </button>
        )}
      </div>
    </div>
  );
};

export default RequestCard;
