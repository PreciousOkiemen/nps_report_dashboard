import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import { Institution, Metric, InstitutionMetric, InstitutionWithProgress } from './types';
import { Plus, Settings, BarChart3 } from 'lucide-react';
import InstitutionCard from './components/InstitutionCard';
import AddInstitutionModal from './components/AddInstitutionModal';
import MetricsManagementModal from './components/MetricsManagementModal';
import SummaryPage from './components/SummaryPage';

type ViewMode = 'dashboard' | 'summary';

function App() {
  const [institutions, setInstitutions] = useState<InstitutionWithProgress[]>([]);
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [institutionMetrics, setInstitutionMetrics] = useState<InstitutionMetric[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showMetricsModal, setShowMetricsModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('dashboard');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    await Promise.all([loadInstitutions(), loadMetrics(), loadInstitutionMetrics()]);
    setLoading(false);
  };

  const loadInstitutions = async () => {
    const { data, error } = await supabase
      .from('institutions')
      .select('*')
      .order('name');

    if (!error && data) {
      setInstitutions(data.map(inst => ({
        ...inst,
        currentPercentage: 0,
        completedMetrics: new Set()
      })));
    }
  };

  const loadMetrics = async () => {
    const { data, error } = await supabase
      .from('metrics')
      .select('*')
      .order('order_index');

    if (!error && data) {
      setMetrics(data);
    }
  };

  const loadInstitutionMetrics = async () => {
    const { data, error } = await supabase
      .from('institution_metrics')
      .select('*');

    if (!error && data) {
      setInstitutionMetrics(data);
    }
  };

  useEffect(() => {
    const updated = institutions.map(inst => {
      const completed = institutionMetrics
        .filter(im => im.institution_id === inst.id && im.completed)
        .map(im => im.metric_id);

      const completedSet = new Set(completed);

      let maxPercentage = 0;
      metrics.forEach(metric => {
        if (completedSet.has(metric.id)) {
          maxPercentage = Math.max(maxPercentage, metric.percentage_value);
        }
      });

      return {
        ...inst,
        currentPercentage: maxPercentage,
        completedMetrics: completedSet
      };
    });

    setInstitutions(updated);
  }, [institutionMetrics, metrics]);

  const toggleMetric = async (institutionId: string, metricId: string) => {
    const existing = institutionMetrics.find(
      im => im.institution_id === institutionId && im.metric_id === metricId
    );

    if (existing) {
      const { error } = await supabase
        .from('institution_metrics')
        .update({ completed: !existing.completed })
        .eq('id', existing.id);

      if (!error) {
        setInstitutionMetrics(prev =>
          prev.map(im =>
            im.id === existing.id ? { ...im, completed: !im.completed } : im
          )
        );
      }
    } else {
      const { data, error } = await supabase
        .from('institution_metrics')
        .insert({ institution_id: institutionId, metric_id: metricId, completed: true })
        .select()
        .single();

      if (!error && data) {
        setInstitutionMetrics(prev => [...prev, data]);
      }
    }
  };

  const addInstitution = async (name: string) => {
    const { data, error } = await supabase
      .from('institutions')
      .insert({ name })
      .select()
      .single();

    if (!error && data) {
      setInstitutions(prev => [...prev, {
        ...data,
        currentPercentage: 0,
        completedMetrics: new Set()
      }]);
      setShowAddModal(false);
    }
  };

  const deleteInstitution = async (id: string) => {
    const { error } = await supabase
      .from('institutions')
      .delete()
      .eq('id', id);

    if (!error) {
      setInstitutions(prev => prev.filter(inst => inst.id !== id));
      setInstitutionMetrics(prev => prev.filter(im => im.institution_id !== id));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-slate-600">Loading...</div>
      </div>
    );
  }

  if (viewMode === 'summary') {
    return (
      <>
        <div className="sticky top-0 z-40 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div>
                <h1 className="text-xl font-bold text-slate-900">Institution Grading System</h1>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('dashboard')}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setViewMode('summary')}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Summary
                </button>
              </div>
            </div>
          </div>
        </div>
        <SummaryPage
          institutions={institutions}
          metrics={metrics}
          institutionMetrics={institutionMetrics}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 z-40 bg-white border-b border-slate-200 mb-8">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div>
              <h1 className="text-xl font-bold text-slate-900">Institution Grading System</h1>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('dashboard')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
                Dashboard
              </button>
              <button
                onClick={() => setViewMode('summary')}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Summary
              </button>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowMetricsModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              <Settings className="w-4 h-4" />
              Manage Metrics
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Institution
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Edit Institution Status</h2>
          <p className="text-slate-600 mt-1">Click metrics to mark them as completed</p>
        </div>

        {institutions.length === 0 ? (
          <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
            <p className="text-slate-600 mb-4">No institutions yet</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Add your first institution
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {institutions.map(institution => (
              <InstitutionCard
                key={institution.id}
                institution={institution}
                metrics={metrics}
                onToggleMetric={toggleMetric}
                onDelete={deleteInstitution}
              />
            ))}
          </div>
        )}
      </div>

      {showAddModal && (
        <AddInstitutionModal
          onClose={() => setShowAddModal(false)}
          onAdd={addInstitution}
        />
      )}

      {showMetricsModal && (
        <MetricsManagementModal
          metrics={metrics}
          onClose={() => setShowMetricsModal(false)}
          onUpdate={loadMetrics}
        />
      )}
    </div>
  );
}

export default App;
