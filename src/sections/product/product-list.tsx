// @mui
import Box, { BoxProps } from '@mui/material/Box';
// types
import { IProduct } from 'src/types/product';
//
import ProductItem from './product-item';
import { ProductItemSkeleton } from './product-skeleton';

// ----------------------------------------------------------------------

type Props = BoxProps & {
  products: IProduct[];
  loading?: boolean;
};

export default function ProductList({ products, loading, ...other }: Props) {
  const renderSkeleton = (
    <>
      {[...Array(12)].map((_, index) => (
        <ProductItemSkeleton key={index} />
      ))}
    </>
  );

  const renderList = (
    <>
      {products.map((product) => (
        <ProductItem key={product.productId} product={product} />
      ))}
    </>
  );

  return (
    <>
      <Box
        gap={2}
        rowGap={4}
        display="grid"
        gridTemplateColumns={{
          xs: 'repeat(2, 1fr)',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(4, 1fr)',
          lg: 'repeat(4, 1fr)',
        }}
        py={2}
        {...other}
      >
        {loading ? renderSkeleton : renderList}
      </Box>
    </>
  );
}
