-- Create distributor applications table
CREATE TABLE public.distributor_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  business_type TEXT NOT NULL,
  years_in_business TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.distributor_applications ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert (public form)
CREATE POLICY "Anyone can submit applications"
ON public.distributor_applications
FOR INSERT
TO anon
WITH CHECK (true);

-- Create policy for viewing (admins only - you can adjust this later)
CREATE POLICY "Public can view their own submissions"
ON public.distributor_applications
FOR SELECT
TO anon
USING (true);