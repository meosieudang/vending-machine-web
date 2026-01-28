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
import { debounce, multiply } from 'lodash';
import { useRouter } from 'src/hooks/use-router';
// import { ColorPreview } from 'src/components/color-utils';

// ----------------------------------------------------------------------

type Props = {
  product: IProduct;
};

export default function ProductItem({ product }: Props) {
  let { productId, productName, imageUrl, price, quantity, isAvailable } = product;

  // const dispatch = useDispatch();
  const { addToCart } = useProductStore();
  const router = useRouter();
  const linkTo = `/product/${productId}`;
  const [isAdding, setIsAdding] = useState(false);

  const handleAddCart = async () => {
    const newProduct = {
      id: productId,
      name: productName,
      coverUrl: imageUrl,
      available: quantity,
      price: product.price,
      colors: [],
      size: '',
      quantity: 1,
      subTotal: multiply(product.price, 1),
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
  const renderLabels = true && (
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
      {!isAvailable && (
        <Label variant="filled" color="error">
          Hết hàng
        </Label>
      )}
    </Stack>
  );

  const onClickImg = () => {
    if (isAvailable) {
      handleAddCart();
      router.replace(`${productId}/details`, { product });
    }
  };

  const renderImg = (
    <Box sx={{ position: 'relative', p: 1 }}>
      <Image
        alt={productName}
        src={imageUrl}
        ratio="1/1"
        sx={{ borderRadius: 1.5, ...(!isAvailable && { opacity: 0.48, filter: 'grayscale(1)' }) }}
        onClick={onClickImg}
      />
    </Box>
  );

  const renderContent = (
    <Stack spacing={1} sx={{ px: 1, pb: 0.5 }}>
      <Typography color="inherit" variant="h5" noWrap textAlign="center">
        {productName}
      </Typography>

      <Typography variant="h6" textAlign="center" fontWeight={500} color="primary">
        {fCurrency(product?.price ?? 0)}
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
