export interface Institution {
  id: string;
  name: string;
  created_at: string;
}

export interface Metric {
  id: string;
  name: string;
  percentage_value: number;
  order_index: number;
  created_at: string;
}

export interface InstitutionMetric {
  id: string;
  institution_id: string;
  metric_id: string;
  completed: boolean;
  created_at: string;
}

export interface InstitutionWithProgress extends Institution {
  currentPercentage: number;
  completedMetrics: Set<string>;
}
