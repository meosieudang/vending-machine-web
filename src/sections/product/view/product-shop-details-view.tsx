import { useEffect, useCallback, useState } from 'react';
// @mui
import { alpha } from '@mui/material/styles';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
// redux
// import { useDispatch } from 'src/redux/store';
// import { getProduct } from 'src/redux/slices/product';
// routes
// import { paths } from 'src/routes/paths';
// import { useParams } from 'src/routes/hook';
// import { RouterLink } from 'src/routes/components';
// components
import Iconify from 'src/components/iconify';
import EmptyContent from 'src/components/empty-content';
// import { useSettingsContext } from 'src/components/settings';
// import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
//
import { CartIcon } from '../_common';
import { useProduct } from '../hooks';
import ProductDetailsReview from '../product-details-review';
import { ProductDetailsSkeleton } from '../product-skeleton';
import ProductDetailsSummary from '../product-details-summary';
import ProductDetailsDescription from '../product-details-description';
import { ProductDetailsCarousel } from '../product-details-carousel';
import { useProductStore } from 'src/zustand/product';
import { useLocation } from 'react-router-dom';
import { useParams } from 'src/hooks/use-params';
import Image from 'src/components/image';
import { Divider, Stack } from '@mui/material';
import { useCountdownSeconds } from 'src/hooks/use-countdown';
import { useRouter } from 'src/hooks/use-router';
import { multiply, times } from 'lodash';
import { ca } from 'date-fns/locale';
import CheckoutDialog from './checkout-dialog';
import { useBoolean } from 'src/hooks/use-boolean';

function useInitial() {
  const params = useParams();
  const location = useLocation();
  console.log(location.state?.product, 'location.state?.product');
  const { getProduct } = useProductStore();

  const { id } = params;

  const getProductCallback = useCallback(() => {
    if (id) {
      getProduct(location.state?.product);
    }
  }, [getProduct, id]);

  useEffect(() => {
    getProductCallback();
  }, [getProductCallback]);

  return null;
}

export default function ProductShopDetailsView() {
  useInitial();

  // const settings = useSettingsContext();

  const { product, checkout, onAddCart, onGotoStep, productStatus, resetCart, onSetQuantity } =
    useProduct();

  const renderSkeleton = <ProductDetailsSkeleton />;

  const renderError = (
    <EmptyContent
      filled
      title={`${productStatus.error?.message}`}
      action={
        <Button
          // component={RouterLink}
          // href={paths.product.root}
          startIcon={<Iconify icon="eva:arrow-ios-back-fill" width={16} />}
          sx={{ mt: 3 }}
        >
          Back to List
        </Button>
      }
      sx={{ py: 10 }}
    />
  );

  const { countdown, counting, startCountdown } = useCountdownSeconds(60);
  useEffect(() => {
    // startCountdown();
  }, []);
  const router = useRouter();

  const handleBack = () => {
    resetCart();
    router.replace('/products');
  };

  const onBuy = () => {
    // onAddCart();
    // onGotoStep(1);
    open.onTrue();
  };

  const renderActions = (
    <Box sx={{ display: 'flex', flex: 1, alignItems: 'center', flexDirection: 'column', width: 1 }}>
      <Stack direction="column" spacing={4} width={1}>
        <Button
          fullWidth
          size="large"
          type="submit"
          variant="contained"
          // disabled={disabledActions}
          sx={{ height: 100 }}
          onClick={onBuy}
        >
          <Typography variant="h3">Mua ngay</Typography>
        </Button>

        <Button
          fullWidth
          // disabled={isMaxQuantity || disabledActions}
          size="large"
          variant="outlined"
          startIcon={<Iconify icon="famicons:chevron-back-outline" width={48} />}
          onClick={handleBack}
          sx={{ whiteSpace: 'nowrap', height: 100 }}
        >
          <Typography variant="h3">Quay lại {counting && `(${countdown}s)`}</Typography>
        </Button>
      </Stack>
    </Box>
  );
  console.log(product, 'ee', checkout);

  const renderProduct = product && (
    <Box display="flex" flexDirection="column" height="100%">
      <Box>
        <Grid container spacing={{ xs: 3, md: 5 }}>
          <Grid xs={12} md={4}>
            <ProductDetailsCarousel images={[product?.imageUrl]} />
          </Grid>

          <Grid xs={12} md={8}>
            <ProductDetailsSummary
              product={product}
              cart={checkout.cart}
              onSetQuantity={onSetQuantity}
              disabledActions={!product?.quantity}
            />
          </Grid>

          <Grid xs={12} md={12}>
            <Divider sx={{ borderStyle: 'dashed', borderColor: 'primary.main' }} />

            <Stack direction={'row'} justifyContent={'space-between'} py={2}>
              <Typography variant="h4">{`Số tiền thanh toán`}</Typography>
              <Typography
                variant="h4"
                color={'error.main'}
              >{`${multiply(checkout.cart?.[0]?.subTotal, checkout.cart?.[0]?.quantity)} VND`}</Typography>
            </Stack>
            <Divider sx={{ borderStyle: 'dashed', borderColor: 'primary.main' }} />
          </Grid>
        </Grid>
      </Box>

      <Box mt="auto">{renderActions}</Box>
    </Box>
  );
  const open = useBoolean();

  const onPaymentDone = () => {
    open.onFalse();
    setTimeout(() => {
      resetCart();
      router.replace('/products');
    }, 500);
  };

  return (
    <Container
      maxWidth="xl"
      className="bg"
      sx={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
      }}
    >
      <Box flex={1} />
      {/* {productStatus.loading ? (
        renderSkeleton
      ) : (
        <>{productStatus.error ? renderError : renderProduct}</>
      )} */}
      <Box sx={{ bgcolor: 'white', minHeight: '1216px' }} borderRadius={4} p={4}>
        {renderProduct}
      </Box>
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center', // center vertical
          justifyContent: 'center', // center horizontal
        }}
      >
        <Image src="/logo/logo_CREASIA.png" sx={{ width: 600 }} />
      </Box>
      <CheckoutDialog open={open.value} onClose={open.onFalse} onPaymentDone={onPaymentDone} />
    </Container>
  );
}
