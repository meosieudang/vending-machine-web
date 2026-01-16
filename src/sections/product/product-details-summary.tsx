import { useEffect, useCallback } from 'react';
import { Controller, useForm } from 'react-hook-form';
// @mui
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import { formHelperTextClasses } from '@mui/material/FormHelperText';
// routes
// import { paths } from 'src/routes/paths';
// import { useRouter } from 'src/routes/hook';
// utils
import { fShortenNumber, fCurrency } from 'src/utils/format-number';
// types
import { IProduct, ICheckoutCartItem } from 'src/types/product';
// components
import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import FormProvider, { RHFSelect } from 'src/components/hook-form';
//
import { IncrementerButton } from './_common';
import { useRouter } from 'src/hooks/use-router';
import { useCountdownSeconds } from 'src/hooks/use-countdown';
import dayjs from 'dayjs';
import { IconButton } from '@mui/material';
import { times } from 'lodash';

// ----------------------------------------------------------------------

interface FormValuesProps extends Omit<ICheckoutCartItem, 'colors'> {
  colors: string;
}

type Props = {
  product: IProduct;
  cart: ICheckoutCartItem[];
  disabledActions?: boolean;
  onGotoStep: (step: number) => void;
  onAddCart: (cartItem: ICheckoutCartItem) => void;
};

export default function ProductDetailsSummary({
  cart,
  product,
  onAddCart,
  onGotoStep,
  disabledActions = false,
  ...other
}: Props) {
  // const router = useRouter();
  //   const navigate = useNavigate();
  const router = useRouter();

  // const {
  //     id,
  //     name,
  //     sizes,
  //     price,
  //     coverUrl,
  //     colors,
  //     newLabel,
  //     available,
  //     priceSale,
  //     saleLabel,
  //     totalRatings,
  //     totalReviews,
  //     inventoryType,
  //     subDescription
  // } = product;

  const { id, productName, imageUrl, priceSale, quantity } = product;

  const existProduct = cart.map((item) => item.id).includes(id.toString());

  const isMaxQuantity =
    cart.filter((item) => item.id == id.toString()).map((item) => item.quantity)[0] >= quantity;

  const defaultValues = {
    id: id.toString(),
    name: productName,
    coverUrl: imageUrl,
    available: quantity,
    price: priceSale,
    colors: 'red',
    size: '',
    quantity: quantity < 1 ? 0 : 1,
  };

  const methods = useForm<FormValuesProps>({
    defaultValues,
  });

  const { reset, watch, control, setValue, handleSubmit } = methods;

  const values = watch();

  useEffect(() => {
    if (product) {
      reset(defaultValues);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product]);

  const onSubmit = useCallback(
    async (data: FormValuesProps) => {
      try {
        if (!existProduct) {
          onAddCart({
            ...data,
            colors: [values.colors],
            subTotal: data.price * data.quantity,
          });
        }
        onGotoStep(0);
        // navigate('/checkout');
      } catch (error) {
        console.error(error);
      }
    },
    [existProduct, onAddCart, onGotoStep, values.colors]
  );

  const handleAddCart = useCallback(() => {
    try {
      onAddCart({
        ...values,
        colors: [values.colors],
        subTotal: values.price * values.quantity,
      });
    } catch (error) {
      console.error(error);
    }
  }, [onAddCart, values]);

  // ----------------------------------------------------------------------

  const renderPrice = (
    <Box sx={{ typography: 'h4' }}>
      {/* {priceSale && (
                <Box component="span" sx={{ color: 'text.disabled', textDecoration: 'line-through', mr: 0.5 }}>
                    {fCurrency(priceSale)}
                </Box>
            )} */}

      {fCurrency(priceSale)}
    </Box>
  );

  const renderShare = (
    <Stack direction="row" spacing={3} justifyContent="center">
      <Link
        variant="subtitle2"
        sx={{ color: 'text.secondary', display: 'inline-flex', alignItems: 'center' }}
      >
        <Iconify icon="mingcute:add-line" width={16} sx={{ mr: 1 }} />
        Compare
      </Link>

      <Link
        variant="subtitle2"
        sx={{ color: 'text.secondary', display: 'inline-flex', alignItems: 'center' }}
      >
        <Iconify icon="solar:heart-bold" width={16} sx={{ mr: 1 }} />
        Favorite
      </Link>

      <Link
        variant="subtitle2"
        sx={{ color: 'text.secondary', display: 'inline-flex', alignItems: 'center' }}
      >
        <Iconify icon="solar:share-bold" width={16} sx={{ mr: 1 }} />
        Share
      </Link>
    </Stack>
  );

  const renderQuantity = (
    <Stack spacing={2}>
      <Stack direction="row" alignItems={'center'}>
        <Typography variant="h3" sx={{ flexGrow: 1 }}>
          Số lượng
        </Typography>

        <Stack spacing={2} direction={'row'}>
          {times(5).map((v, idx) => (
            <Button
              variant="outlined"
              sx={{ width: 70, height: 70 }}
              onClick={() => setValue('quantity', idx + 1)}
              color={values.quantity == idx + 1 ? 'primary' : 'inherit'}
            >
              <Typography variant="h3">{idx + 1}</Typography>
            </Button>
          ))}
        </Stack>
      </Stack>
      <Typography variant="h5" component="div" sx={{ textAlign: 'right' }} color={'text.secondary'}>
        Còn lại: {quantity}
      </Typography>
    </Stack>
  );

  const { countdown, counting, startCountdown } = useCountdownSeconds(60);

  useEffect(() => {
    // startCountdown();
  }, []);

  useEffect(() => {
    countdown == 1 && router.replace('/products');
  }, [countdown]);

  const renderActions = (
    <Stack direction="row" spacing={2}>
      <Button
        fullWidth
        size="large"
        type="submit"
        variant="contained"
        disabled={disabledActions}
        sx={{
          height: 100,
        }}
      >
        <Typography variant="h4">Mua ngay</Typography>
      </Button>

      <Button
        fullWidth
        disabled={isMaxQuantity || disabledActions}
        size="large"
        variant="text"
        startIcon={<Iconify icon="famicons:chevron-back-outline" width={24} />}
        onClick={() => router.replace('/products')}
        sx={{ whiteSpace: 'nowrap', height: 100 }}
      >
        <Typography variant="h4">Quay lại {counting && `(${countdown}s)`}</Typography>
      </Button>
    </Stack>
  );

  const renderSubDescription = (
    <Typography variant="h5" sx={{ color: 'error.main' }} fontWeight={'normal'}>
      {`Ngày hết hạn: ${dayjs().format('DD-MM-YYYY')}`}
    </Typography>
  );

  // const renderRating = (
  //     <Stack
  //         direction="row"
  //         alignItems="center"
  //         sx={{
  //             color: 'text.disabled',
  //             typography: 'body2'
  //         }}
  //     >
  //         <Rating size="small" value={totalRatings} precision={0.1} readOnly sx={{ mr: 1 }} />
  //         {`(${fShortenNumber(totalReviews)} reviews)`}
  //     </Stack>
  // );

  const renderLabels = quantity == 0 && (
    <Stack direction="row" alignItems="center" spacing={1}>
      {/* {newLabel.enabled && <Label color="info">{newLabel.content}</Label>}
            {saleLabel.enabled && <Label color="error">{saleLabel.content}</Label>} */}
      {!quantity && (
        <Label variant="filled" color="default">
          Hết hàng
        </Label>
      )}
    </Stack>
  );

  // const renderInventoryType = (
  //     <Box
  //         component="span"
  //         sx={{
  //             typography: 'overline',
  //             color:
  //                 (inventoryType === 'out of stock' && 'error.main') ||
  //                 (inventoryType === 'low stock' && 'warning.main') ||
  //                 'success.main'
  //         }}
  //     >
  //         {inventoryType}
  //     </Box>
  // );

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={3} sx={{}} {...other}>
        <Stack spacing={1} alignItems="flex-start">
          {renderLabels}

          {/* {renderInventoryType} */}

          <Typography variant="h3">{'D720-V2-S-ABKB-KHO-G01'}</Typography>
          <Typography variant="h3">{'productName'}</Typography>

          {/* {renderRating} */}

          {renderPrice}

          {renderSubDescription}
        </Stack>

        <Divider sx={{ borderStyle: 'dashed' }} />

        {/* {renderColorOptions} */}

        {/* {renderSizeOptions} */}

        {renderQuantity}

        <Divider sx={{ borderStyle: 'dashed' }} />

        {/* {renderActions} */}

        {/* {renderShare} */}
      </Stack>
    </FormProvider>
  );
}
