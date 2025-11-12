-- Fix function search path security warning
CREATE OR REPLACE FUNCTION sync_to_google_sheets()
RETURNS TRIGGER AS $$
BEGIN
  -- Call the edge function asynchronously
  PERFORM net.http_post(
    url := 'https://xvceqdbrxvibqyuilqva.supabase.co/functions/v1/sync-to-sheets',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2Y2VxZGJyeHZpYnF5dWlscXZhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxMjkzNjIsImV4cCI6MjA3NzcwNTM2Mn0.axr315uK6uwytbgSm9YSpbg098NrZPAUlGx78obRpSA'
    ),
    body := jsonb_build_object('trigger', 'auto')
  );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;