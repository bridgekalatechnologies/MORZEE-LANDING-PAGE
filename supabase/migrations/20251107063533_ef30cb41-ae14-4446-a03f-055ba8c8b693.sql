-- Revert dealer_applications back to distributor_applications
ALTER TABLE public.dealer_applications RENAME TO distributor_applications;