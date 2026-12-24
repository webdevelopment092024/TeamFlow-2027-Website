ALTER TABLE public.assignments
  ADD COLUMN IF NOT EXISTS delivery_status text NOT NULL DEFAULT 'Pending'
    CHECK (delivery_status IN ('Pending','Delivered','Approved','Rejected')),
  ADD COLUMN IF NOT EXISTS delivered_at date,
  ADD COLUMN IF NOT EXISTS submission_link text,
  ADD COLUMN IF NOT EXISTS delivery_notes text,
  ADD COLUMN IF NOT EXISTS reviewed_at timestamptz;

CREATE INDEX IF NOT EXISTS idx_assignments_project_delivery
  ON public.assignments(project_id, delivery_status);
