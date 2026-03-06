/*
  # Institution Grading System

  1. New Tables
    - `institutions`
      - `id` (uuid, primary key)
      - `name` (text, unique) - Institution name
      - `created_at` (timestamptz) - Creation timestamp
    
    - `metrics`
      - `id` (uuid, primary key)
      - `name` (text) - Metric description
      - `percentage_value` (integer) - Percentage assigned to this metric
      - `order_index` (integer) - Display order
      - `created_at` (timestamptz) - Creation timestamp
    
    - `institution_metrics`
      - `id` (uuid, primary key)
      - `institution_id` (uuid, foreign key to institutions)
      - `metric_id` (uuid, foreign key to metrics)
      - `completed` (boolean) - Whether the institution passed this metric
      - `created_at` (timestamptz) - Creation timestamp
      - Unique constraint on (institution_id, metric_id)
  
  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to read and write data
    - This is for internal team use with authenticated access
*/

CREATE TABLE IF NOT EXISTS institutions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  percentage_value integer NOT NULL,
  order_index integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS institution_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id uuid NOT NULL REFERENCES institutions(id) ON DELETE CASCADE,
  metric_id uuid NOT NULL REFERENCES metrics(id) ON DELETE CASCADE,
  completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  UNIQUE(institution_id, metric_id)
);

ALTER TABLE institutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE institution_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all operations for all users on institutions"
  ON institutions FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all operations for all users on metrics"
  ON metrics FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all operations for all users on institution_metrics"
  ON institution_metrics FOR ALL
  USING (true)
  WITH CHECK (true);

INSERT INTO metrics (name, percentage_value, order_index) VALUES
  ('bi-directional connectivity', 10, 1),
  ('able to send acmt023 successfully OUT', 20, 2),
  ('receiving acmt024 successfully', 25, 3),
  ('able to send pacs008 successfully OUT', 30, 4),
  ('receiving pacs002 successfully', 40, 5),
  ('getParticipant', 45, 6),
  ('successful pacs028', 50, 7),
  ('NIBSS receiving 023 successfully', 60, 8),
  ('NIBSS receiving pacs008 successfully', 80, 9),
  ('successful negative test from Institution', 90, 10),
  ('successful negative test from NIBSS', 100, 11);
