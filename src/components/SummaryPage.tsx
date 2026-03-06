import { Institution, Metric, InstitutionMetric } from '../types';
import { Download, FileText } from 'lucide-react';

interface Props {
  institutions: Institution[];
  metrics: Metric[];
  institutionMetrics: InstitutionMetric[];
}

export default function SummaryPage({ institutions, metrics, institutionMetrics }: Props) {
  const getInstitutionPercentage = (institutionId: string) => {
    const completed = institutionMetrics
      .filter(im => im.institution_id === institutionId && im.completed)
      .map(im => im.metric_id);

    const completedSet = new Set(completed);
    let maxPercentage = 0;

    metrics.forEach(metric => {
      if (completedSet.has(metric.id)) {
        maxPercentage = Math.max(maxPercentage, metric.percentage_value);
      }
    });

    return maxPercentage;
  };

  const sortedInstitutions = [...institutions].sort((a, b) => {
    const percentA = getInstitutionPercentage(a.id);
    const percentB = getInstitutionPercentage(b.id);
    return percentB - percentA;
  });

  const getGradeColor = (percentage: number) => {
    if (percentage === 100) return 'text-green-700 bg-green-50';
    if (percentage >= 80) return 'text-emerald-700 bg-emerald-50';
    if (percentage >= 60) return 'text-blue-700 bg-blue-50';
    if (percentage >= 40) return 'text-yellow-700 bg-yellow-50';
    if (percentage >= 20) return 'text-orange-700 bg-orange-50';
    if (percentage > 0) return 'text-slate-700 bg-slate-50';
    return 'text-slate-500 bg-slate-50';
  };

  const getProgressBarColor = (percentage: number) => {
    if (percentage === 100) return 'bg-green-600';
    if (percentage >= 80) return 'bg-emerald-600';
    if (percentage >= 60) return 'bg-blue-600';
    if (percentage >= 40) return 'bg-yellow-600';
    if (percentage >= 20) return 'bg-orange-600';
    return 'bg-slate-400';
  };

  const downloadCSV = () => {
    const headers = ['Institution', 'Percentage'];
    const rows = sortedInstitutions.map(inst => [
      inst.name,
      getInstitutionPercentage(inst.id)
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `institution-grading-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const downloadJSON = () => {
    const data = {
      generatedAt: new Date().toISOString(),
      institutions: sortedInstitutions.map(inst => ({
        name: inst.name,
        percentage: getInstitutionPercentage(inst.id)
      }))
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `institution-grading-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Institution Grading Summary</h1>
          <p className="text-slate-600 mt-1">Overview of all institutions and their compliance status</p>
        </div>

        <div className="flex gap-3 mb-8">
          <button
            onClick={downloadCSV}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download CSV
          </button>
          <button
            onClick={downloadJSON}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FileText className="w-4 h-4" />
            Download JSON
          </button>
        </div>

        {institutions.length === 0 ? (
          <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
            <p className="text-slate-600">No institutions yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedInstitutions.map((institution) => {
              const percentage = getInstitutionPercentage(institution.id);
              return (
                <div key={institution.id} className="bg-white rounded-lg border border-slate-200 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-slate-900">{institution.name}</h3>
                    <span className={`px-3 py-1 rounded-full font-bold text-sm ${getGradeColor(percentage)}`}>
                      {percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${getProgressBarColor(percentage)}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-blue-900 mb-4">Metrics Reference</h2>
          <div className="grid gap-2">
            {metrics.map((metric) => (
              <div key={metric.id} className="flex justify-between text-sm">
                <span className="text-blue-700">{metric.name}</span>
                <span className="font-semibold text-blue-900">{metric.percentage_value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
