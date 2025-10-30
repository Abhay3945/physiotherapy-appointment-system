-- Update the appointments table status check constraint to allow MISSED status
ALTER TABLE appointments DROP CONSTRAINT IF EXISTS appointments_status_check;

ALTER TABLE appointments ADD CONSTRAINT appointments_status_check 
    CHECK (status IN ('CONFIRMED', 'CANCELLED', 'COMPLETED', 'MISSED'));