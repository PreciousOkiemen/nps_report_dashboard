import { InstitutionWithProgress, Metric } from '../types';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react';

interface Props {
  institution: InstitutionWithProgress;
  metrics: Metric[];
  onToggleMetric: (institutionId: string, metricId: string) => void;
  onDelete: (id: string) => void;
}

export default function InstitutionCard({ institution, metrics, onToggleMetric, onDelete }: Props) {
  const getProgressColor = (percentage: number) => {
    if (percentage === 100) return 'bg-green-600';
    if (percentage >= 80) return 'bg-emerald-600';
    if (percentage >= 60) return 'bg-blue-600';
    if (percentage >= 40) return 'bg-yellow-600';
    if (percentage >= 20) return 'bg-orange-600';
    return 'bg-slate-400';
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${institution.name}?`)) {
      onDelete(institution.id);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-slate-900">{institution.name}</h2>
            <div className="mt-3 flex items-center gap-4">
              <div className="flex-1 bg-slate-200 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${getProgressColor(institution.currentPercentage)}`}
                  style={{ width: `${institution.currentPercentage}%` }}
                />
              </div>
              <div className="text-2xl font-bold text-slate-900 min-w-[60px] text-right">
                {institution.currentPercentage}%
              </div>
            </div>
          </div>
          <button
            onClick={handleDelete}
            className="ml-4 p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-2">
          {metrics.map((metric) => {
            const isCompleted = institution.completedMetrics.has(metric.id);
            return (
              <button
                key={metric.id}
                onClick={() => onToggleMetric(institution.id, metric.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all ${
                  isCompleted
                    ? 'border-green-200 bg-green-50 hover:bg-green-100'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-400 flex-shrink-0" />
                )}
                <span className={`flex-1 text-left ${isCompleted ? 'text-slate-900' : 'text-slate-600'}`}>
                  {metric.name}
                </span>
                <span className={`font-semibold ${isCompleted ? 'text-green-700' : 'text-slate-500'}`}>
                  {metric.percentage_value}%
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
