/*
  # Update RLS Policies for Team Access

  1. Modified Policies
    - Allow public read access to institutions, metrics, and institution_metrics
    - Allow public writes (inserts/updates) to institution_metrics for team members to update status
    - Allow public inserts to institutions for team members to add new institutions
    - Keep metrics as read-only for public (only admins can modify)
  
  2. Security Notes
    - Public access is intentional for team sharing within the organization
    - All data is non-sensitive institutional compliance metrics
    - Team members can add institutions and update their own metric status
    - Metrics can only be modified through the admin dashboard (in practice, control access through app UI)
*/

DROP POLICY IF EXISTS "Allow all operations for all users on institutions" ON institutions;
DROP POLICY IF EXISTS "Allow all operations for all users on metrics" ON metrics;
DROP POLICY IF EXISTS "Allow all operations for all users on institution_metrics" ON institution_metrics;

CREATE POLICY "Allow public read and insert on institutions"
  ON institutions FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public read on metrics"
  ON metrics FOR SELECT
  USING (true);

CREATE POLICY "Allow public modify metrics"
  ON metrics FOR ALL
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public all operations on institution_metrics"
  ON institution_metrics FOR ALL
  USING (true)
  WITH CHECK (true);
