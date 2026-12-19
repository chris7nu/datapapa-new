CREATE POLICY "Customers can create pending orders"
ON public.orders
FOR INSERT
TO anon, authenticated
WITH CHECK (
  payment_status = 'pending'
  AND delivery_status = 'pending'
  AND payment_reference IS NULL
  AND customer_name IS NULL
  AND EXISTS (
    SELECT 1
    FROM public.packages p
    WHERE p.network = public.orders.network
      AND p.bundle_gb = public.orders.bundle_gb
      AND p.price = public.orders.amount
      AND p.is_active = true
  )
);
