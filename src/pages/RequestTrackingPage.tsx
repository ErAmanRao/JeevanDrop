import { useParams, useNavigate } from 'react-router-dom';
import { getRequestById, demoRequests } from '@/data/demoData';
import RequestTracker from '@/components/RequestTracker';

export default function RequestTrackingPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const request = id ? getRequestById(id) : undefined;

  if (!request) {
    return (
      <div className="bg-ink-50 min-h-screen pb-20">
        <div className="container-max py-20">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-extrabold text-ink-900">Request Tracking</h1>
            <p className="text-sm text-ink-500 mt-1">Track your blood request status</p>
          </div>
          <div className="text-center py-12">
            <p className="text-ink-500 mb-4">No request ID specified. Here are active demo requests:</p>
            <div className="max-w-md mx-auto space-y-3">
              {demoRequests.map(r => (
                <button
                  key={r.id}
                  onClick={() => navigate(`/request/${r.id}`)}
                  className="card card-hover p-4 w-full text-left"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-ink-900 text-sm">{r.id}</p>
                      <p className="text-xs text-ink-500">{r.bloodGroup} • {r.component} • {r.units} units</p>
                    </div>
                    <span className={`badge text-xs ${r.status === 'completed' ? 'bg-success-100 text-success-700' : 'bg-warning-100 text-warning-700'}`}>
                      {r.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="container-max py-6">
        <button onClick={() => navigate(-1)} className="text-sm text-ink-500 hover:text-ink-700 mb-4">← Back</button>
        <div className="max-w-2xl mx-auto">
          <RequestTracker request={request} />
        </div>
      </div>
    </div>
  );
}
