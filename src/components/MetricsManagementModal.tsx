import { useState } from 'react';
import { X, Plus, CreditCard as Edit2, Trash2, Save } from 'lucide-react';
import { Metric } from '../types';
import { supabase } from '../lib/supabase';

interface Props {
  metrics: Metric[];
  onClose: () => void;
  onUpdate: () => void;
}

export default function MetricsManagementModal({ metrics, onClose, onUpdate }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editPercentage, setEditPercentage] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPercentage, setNewPercentage] = useState('');

  const startEdit = (metric: Metric) => {
    setEditingId(metric.id);
    setEditName(metric.name);
    setEditPercentage(metric.percentage_value.toString());
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
    setEditPercentage('');
  };

  const saveEdit = async (id: string) => {
    const percentage = parseInt(editPercentage);
    if (editName.trim() && percentage > 0) {
      await supabase
        .from('metrics')
        .update({ name: editName.trim(), percentage_value: percentage })
        .eq('id', id);

      setEditingId(null);
      setEditName('');
      setEditPercentage('');
      onUpdate();
    }
  };

  const deleteMetric = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this metric? This will affect all institutions.')) {
      await supabase
        .from('metrics')
        .delete()
        .eq('id', id);

      onUpdate();
    }
  };

  const addMetric = async (e: React.FormEvent) => {
    e.preventDefault();
    const percentage = parseInt(newPercentage);
    if (newName.trim() && percentage > 0) {
      const maxOrder = Math.max(...metrics.map(m => m.order_index), 0);
      await supabase
        .from('metrics')
        .insert({
          name: newName.trim(),
          percentage_value: percentage,
          order_index: maxOrder + 1
        });

      setNewName('');
      setNewPercentage('');
      setShowAddForm(false);
      onUpdate();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[80vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">Manage Metrics</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-3 mb-6">
            {metrics.map((metric) => (
              <div
                key={metric.id}
                className="flex items-center gap-3 p-4 border border-slate-200 rounded-lg"
              >
                {editingId === metric.id ? (
                  <>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="flex-1 px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      value={editPercentage}
                      onChange={(e) => setEditPercentage(e.target.value)}
                      className="w-20 px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-slate-600">%</span>
                    <button
                      onClick={() => saveEdit(metric.id)}
                      className="p-2 text-green-600 hover:bg-green-50 rounded transition-colors"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="p-2 text-slate-400 hover:bg-slate-100 rounded transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <span className="flex-1 text-slate-700">{metric.name}</span>
                    <span className="font-semibold text-slate-900">{metric.percentage_value}%</span>
                    <button
                      onClick={() => startEdit(metric)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteMetric(metric.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>

          {showAddForm ? (
            <form onSubmit={addMetric} className="border-2 border-dashed border-slate-300 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Metric name"
                  className="flex-1 px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
                <input
                  type="number"
                  value={newPercentage}
                  onChange={(e) => setNewPercentage(e.target.value)}
                  placeholder="0"
                  className="w-20 px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-slate-600">%</span>
                <button
                  type="submit"
                  disabled={!newName.trim() || !newPercentage}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setNewName('');
                    setNewPercentage('');
                  }}
                  className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setShowAddForm(true)}
              className="w-full flex items-center justify-center gap-2 p-4 border-2 border-dashed border-slate-300 rounded-lg text-slate-600 hover:border-slate-400 hover:text-slate-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add New Metric
            </button>
          )}
        </div>

        <div className="p-6 border-t border-slate-200">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
