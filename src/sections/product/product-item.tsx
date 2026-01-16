// @mui
import Fab from '@mui/material/Fab';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
// routes
// import { RouterLink } from 'src/routes/components';
// utils
import { fCurrency } from 'src/utils/format-number';
// redux
import { useProductStore } from 'src/zustand/product';
// import { useDispatch } from 'src/redux/store';
// import { addToCart } from 'src/redux/slices/product';
// types
import { ICheckoutCartItem, IProduct } from 'src/types/product';
// components
import Label from 'src/components/label';
import Image from 'src/components/image';
import Iconify from 'src/components/iconify';
import { IconButton, Tooltip, Typography } from '@mui/material';
import { useCallback, useState } from 'react';
import { debounce } from 'lodash';
import { useRouter } from 'src/hooks/use-router';
// import { ColorPreview } from 'src/components/color-utils';

// ----------------------------------------------------------------------

type Props = {
  product: IProduct;
};

export default function ProductItem({ product }: Props) {
  // const { id, name, coverUrl, price, colors, available, sizes, priceSale, newLabel, saleLabel } = product;
  const { id, machineName, productName, imageUrl, priceSale, quantity } = product;

  // const dispatch = useDispatch();
  const { addToCart } = useProductStore();
  const router = useRouter();
  const linkTo = `/product/${id}`;
  const [isAdding, setIsAdding] = useState(false);

  const handleAddCart = async () => {
    const newProduct = {
      id: id.toString(),
      name: productName,
      coverUrl: imageUrl,
      available: quantity,
      price: priceSale,
      colors: [],
      size: '',
      quantity: 1,
      subTotal: 0,
    };
    try {
      addToCart(newProduct);
      setIsAdding(false);
    } catch (error) {
      console.error(error);
      setIsAdding(false);
    }
  };

  const addCartDebounced = useCallback(debounce(handleAddCart, 1000), [addToCart]);

  const renderLabels = quantity == 0 && (
    <Stack
      direction="row"
      alignItems="center"
      spacing={1}
      sx={{ position: 'absolute', zIndex: 9, top: 16, right: 16 }}
    >
      {/* {newLabel.enabled && (
                <Label variant="filled" color="info">
                    {newLabel.content}
                </Label>
            )}
            {saleLabel.enabled && (
                <Label variant="filled" color="error">
                    {saleLabel.content}
                </Label>
            )} */}
      {!quantity && (
        <Label variant="filled" color="default">
          Hết hàng
        </Label>
      )}
    </Stack>
  );

  const renderImg = (
    <Box sx={{ position: 'relative', p: 1 }}>
      <Image
        alt={productName}
        src={
          'https://catsoftheweb.com/wp-content/uploads/2024/08/bender-huh-cat.jpeg-1.webp' ||
          imageUrl
        }
        ratio="1/1"
        sx={{ borderRadius: 1.5, ...(!quantity && { opacity: 0.48, filter: 'grayscale(1)' }) }}
        onClick={() => router.replace(`${product.id}/details`, { product })}
      />
    </Box>
  );

  const renderContent = (
    <Stack spacing={1} sx={{ px: 1, pb: 0.5 }}>
      <Link
        onClick={
          () => null
          //  navigate(linkTo, { replace: true, state: { product } })
        }
        color="inherit"
        variant="h5"
        noWrap
        textAlign="center"
      >
        {product.name}
      </Link>

      <Typography variant="h6" textAlign="center" fontWeight="normal">
        {fCurrency(priceSale)}
      </Typography>
    </Stack>
  );

  return (
    <Card
      sx={{
        '&:hover .add-cart-btn': {
          opacity: 1,
        },
      }}
    >
      {renderLabels}

      {renderImg}

      {renderContent}
    </Card>
  );
}
