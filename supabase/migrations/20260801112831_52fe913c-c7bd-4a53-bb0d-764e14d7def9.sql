CREATE TABLE public.registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  student_class text NOT NULL,
  school_name text NOT NULL,
  state text NOT NULL,
  district text NOT NULL,
  city text NOT NULL,
  parent_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  medium text NOT NULL DEFAULT 'English',
  payment_status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.registrations TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.registrations TO authenticated;
GRANT ALL ON public.registrations TO service_role;

ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a registration"
  ON public.registrations FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TABLE public.exam_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  roll_number text NOT NULL UNIQUE,
  student_name text NOT NULL,
  student_class text NOT NULL,
  school_name text NOT NULL,
  total_score integer NOT NULL,
  max_score integer NOT NULL DEFAULT 100,
  national_rank integer NOT NULL,
  state_rank integer NOT NULL,
  grade text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.exam_results TO anon;
GRANT SELECT ON public.exam_results TO authenticated;
GRANT ALL ON public.exam_results TO service_role;

ALTER TABLE public.exam_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published results are publicly viewable"
  ON public.exam_results FOR SELECT TO anon, authenticated USING (true);

INSERT INTO public.exam_results (roll_number, student_name, student_class, school_name, total_score, max_score, national_rank, state_rank, grade) VALUES
  ('OMN2026001', 'Aarav Sharma', 'Class 8', 'Delhi Public School, Jaipur', 94, 100, 12, 2, 'A+'),
  ('OMN2026002', 'Ishita Verma', 'Class 5', 'St. Xavier''s School, Lucknow', 89, 100, 47, 6, 'A'),
  ('OMN2026003', 'Rohan Patel', 'Class 11', 'Kendriya Vidyalaya, Ahmedabad', 97, 100, 4, 1, 'A+'),
  ('OMN2026004', 'Sneha Nair', 'Class 3', 'Bharatiya Vidya Bhavan, Kochi', 85, 100, 118, 14, 'A'),
  ('OMN2026005', 'Kabir Singh', 'Class 10', 'Sacred Heart Convent, Ludhiana', 91, 100, 26, 3, 'A+');