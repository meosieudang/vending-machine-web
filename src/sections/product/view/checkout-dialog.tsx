import * as Yup from 'yup';
import { useCallback, useEffect, useMemo } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import FormProvider, { RHFTextField, RHFSwitch } from 'src/components/hook-form';
import { toast } from 'src/components/snackbar';
import { useQueryClient } from '@tanstack/react-query';
import Image from 'src/components/image';
import { Alert, Divider, Grid, Stack, Typography } from '@mui/material';
import { multiply } from 'lodash';
import { useProduct } from '../hooks';

// ----------------------------------------------------------------------

interface FormValuesProps {
  id: number | null;
  roleName: string;
  roleType: string;
  active: boolean;
}

type Props = {
  open: boolean;
  onClose: VoidFunction;
  currentCheckout?: any;
  onPaymentDone: VoidFunction;
};

export default function CheckoutDialog({ currentCheckout, open, onClose, onPaymentDone }: Props) {
  const onSubmit = useCallback(
    async (data: FormValuesProps) => {
      console.log(data, 'data');
      const request: any = {
        id: Number(data.id) > 0 ? data.id : null,
        roleName: data.roleName,
        roleType: data.roleType,
        active: data.active,
      };

      // mCreateRoles.mutate(request, {
      //   onSuccess: (res) => {
      //     console.log(res, 'res');
      //     if (res.status === 'success') {
      //       queryClient.invalidateQueries({ queryKey: ['useGetRolesQuery'] });
      //       enqueueSnackbar(`${currentRole ? 'Cập nhật' : 'Tạo'} vai trò thành công`);
      //       onClose();
      //     } else {
      //       enqueueSnackbar(`${currentRole ? 'Cập nhật' : 'Tạo'} vai trò thất bại`, {
      //         variant: 'error',
      //       });
      //     }
      //   },
      //   onError: (res) => {
      //     console.log(res, 'res error');
      //     enqueueSnackbar(
      //       res.error?.message || `${currentRole ? 'Cập nhật' : 'Tạo'} vai trò thất bại`,
      //       {
      //         variant: 'error',
      //       }
      //     );
      //   },
      // });
    },
    [onClose]
  );
  const handleClose = (e?: any, reason?: string) => {
    if (reason === 'backdropClick') return;
    onClose();
  };
  const { product, checkout, onAddCart, onGotoStep, productStatus, resetCart, onSetQuantity } =
    useProduct();
  return (
    <Dialog
      fullWidth
      maxWidth={false}
      open={open}
      onClose={handleClose}
      PaperProps={{
        sx: { maxWidth: 720 },
      }}
    >
      <DialogTitle textAlign={'center'}>
        <Typography variant="h3">{'Thanh toán đơn hàng'}</Typography>
      </DialogTitle>

      <DialogContent>
        <Grid container>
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

          <Grid xs={12} md={12}>
            <Stack alignItems="center" justifyContent="center" py={3}>
              <Typography variant="h4" gutterBottom>
                {'Vui lòng quét mã QR bên dưới để thanh toán'}
              </Typography>
              <Typography variant="h5" color="text.secondary" sx={{ mb: 3, fontWeight: 400 }}>
                {'Mã QR có hiệu lực trong 60 giây để đảm bảo tính bảo mật.'}
              </Typography>
              <Image
                src="https://fragrant.mobiletransaction.org/wp-content/uploads/2019/09/qr-code-for-wikipedia.png.webp"
                alt="QR Code"
                style={{ maxWidth: 480, height: 'auto' }}
              />
            </Stack>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button fullWidth variant="outlined" onClick={onClose} size="large" sx={{ height: 100 }}>
          <Typography variant="h4">Đóng</Typography>
        </Button>

        <LoadingButton
          fullWidth
          variant="contained"
          size="large"
          sx={{ height: 100 }}
          onClick={onPaymentDone}
        >
          <Typography variant="h4">{'Tôi đã thanh toán'}</Typography>
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
