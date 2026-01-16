// sections
import { useRouter } from 'src/hooks/use-router';
import { ProductShopDetailsView } from 'src/sections/product/view';

// ----------------------------------------------------------------------

export default function ProductShopDetailsPage() {
  const navigate = useRouter();

  const handleBack = () => {
    navigate.push('/product', { replace: true, direction: 'backward' });
  };

  return (
    <>
      <ProductShopDetailsView />
    </>
  );
}
