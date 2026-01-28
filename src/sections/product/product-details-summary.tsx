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
  onSetQuantity: (id: number, quantity: number) => void;
};

export default function ProductDetailsSummary({
  cart,
  product,
  onSetQuantity,
  disabledActions = false,
  ...other
}: Props) {
  // const router = useRouter();
  //   const navigate = useNavigate();
  const router = useRouter();

  const { productId, productName, imageUrl, price, quantity, totalQuantity } = product;

  const existProduct = cart.map((item) => item.id).includes(productId);

  const isMaxQuantity =
    cart.filter((item) => item.id == productId).map((item) => item.quantity)[0] >= quantity;

  const defaultValues = {
    id: productId,
    name: productName,
    coverUrl: imageUrl,
    available: quantity,
    price,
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
      // try {
      //   if (!existProduct) {
      //     onAddCart({
      //       ...data,
      //       colors: [values.colors],
      //       subTotal: data.price * data.quantity,
      //     });
      //   }
      //   onGotoStep(0);
      //   // navigate('/checkout');
      // } catch (error) {
      //   console.error(error);
      // }
    },
    [existProduct, values.colors]
  );

  // const handleAddCart = useCallback(() => {
  //   try {
  //     onAddCart({
  //       ...values,
  //       colors: [values.colors],
  //       subTotal: values.price * values.quantity,
  //     });
  //   } catch (error) {
  //     console.error(error);
  //   }
  // }, [onAddCart, values]);

  // ----------------------------------------------------------------------

  const renderPrice = (
    <Box sx={{ typography: 'h4' }}>
      {/* {priceSale && (
                <Box component="span" sx={{ color: 'text.disabled', textDecoration: 'line-through', mr: 0.5 }}>
                    {fCurrency(priceSale)}
                </Box>
            )} */}

      {fCurrency(price)}
    </Box>
  );

  console.log(product, 'con');

  const renderQuantity = (
    <Stack spacing={2}>
      <Stack direction="row" alignItems={'center'}>
        <Typography variant="h3" sx={{ flexGrow: 1 }}>
          Số lượng
        </Typography>

        <Stack spacing={2} direction={'row'}>
          {times(5).map((v, idx) => (
            <Button
              key={idx}
              variant={cart?.[0]?.quantity == idx + 1 ? 'soft' : 'outlined'}
              sx={{ width: 70, height: 70 }}
              onClick={() => {
                onSetQuantity(productId, idx + 1);
              }}
              color={cart?.[0]?.quantity == idx + 1 ? 'primary' : 'inherit'}
            >
              <Typography variant="h3">{idx + 1}</Typography>
            </Button>
          ))}
        </Stack>
      </Stack>
      <Typography variant="h5" component="div" sx={{ textAlign: 'right' }} color={'text.secondary'}>
        Còn lại: {totalQuantity}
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

  const renderSubDescription = (
    <Typography variant="h5" sx={{ color: 'error.main' }} fontWeight={'normal'}>
      {`Ngày hết hạn: ${dayjs().format('DD-MM-YYYY')}`}
    </Typography>
  );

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

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={3} sx={{}} {...other}>
        <Stack spacing={1} alignItems="flex-start">
          {renderLabels}

          <Typography variant="h3">{product?.machineName}</Typography>
          <Typography variant="h3">{product?.productName}</Typography>

          {renderPrice}

          {renderSubDescription}
        </Stack>

        <Divider sx={{ borderStyle: 'dashed' }} />

        {renderQuantity}
      </Stack>
    </FormProvider>
  );
}
