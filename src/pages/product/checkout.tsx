// sections
import { CheckoutView } from 'src/sections/product/checkout/view';

// ----------------------------------------------------------------------

export default function CheckoutPage() {
  const handleBack = () => {
    // navigate('/product', { replace: true, direction: 'backward' });
  };
  return (
    <>
      <CheckoutView />
    </>
  );
}
