-- Block all SELECT access to contact_submissions
-- This prevents public exposure of sensitive customer data
-- Until an admin authentication system is implemented, no one can read this data
CREATE POLICY "No public access to contact submissions"
ON public.contact_submissions
FOR SELECT
USING (false);