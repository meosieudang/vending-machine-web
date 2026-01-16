import { useEffect, useCallback } from 'react';
// @mui
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
// redux
// import { useDispatch } from 'src/redux/store';
// import { getCart } from 'src/redux/slices/product';
// _mock
import { PRODUCT_CHECKOUT_STEPS } from 'src/_mock/_product';
// types
import { ICheckoutCartItem } from 'src/types/product';
// components
// import { useSettingsContext } from 'src/components/settings';
//
import { useProduct } from '../../hooks';
import CheckoutCart from '../checkout-cart';
import CheckoutSteps from '../checkout-steps';
import CheckoutPayment from '../checkout-payment';
import CheckoutOrderComplete from '../checkout-order-complete';
import CheckoutBillingAddress from '../checkout-billing-address';
import { useProductStore } from 'src/zustand/product';
import { fCurrency } from 'src/utils/format-number';
import { useCreateOrderZaloMutation } from 'src/api';

// ----------------------------------------------------------------------

function useInitial(cart: ICheckoutCartItem[]) {
  // const dispatch = useDispatch();
  const { getCart } = useProductStore();

  const getCartCallback = useCallback(() => {
    if (cart) {
      // dispatch(getCart(cart));
      getCart(cart);
    }
  }, [cart, getCart]);

  useEffect(() => {
    getCartCallback();
  }, [getCartCallback]);

  return null;
}

export default function CheckoutView() {
  // const settings = useSettingsContext();

  const {
    checkout,
    completed,
    onResetAll,
    onGotoStep,
    onNextStep,
    onBackStep,
    onDeleteCart,
    onResetBilling,
    onCreateBilling,
    onApplyDiscount,
    onApplyShipping,
    onIncreaseQuantity,
    onDecreaseQuantity,
  } = useProduct();

  const { cart, billing, activeStep } = checkout;

  useInitial(cart);

  useEffect(() => {
    if (activeStep === 1) {
      onResetBilling();
    }
  }, [activeStep, onResetBilling]);

  // useEffect(() => {
  //     // if (mConfirmOrder.isPending) return;
  //     events.on(EventName.OnDataCallback, (resp) => {
  //         console.log('Callback data:', resp);
  //         const { eventType, data } = resp;
  //         if (eventType === 'PAY_BY_BANK') {
  //             if (data.appTransID) {
  //                 // gọi api checkTransaction để lấy thông tin giao dịch
  //                 Payment.checkTransaction({
  //                     data,
  //                     success: (rs) => {
  //                         console.log(rs, 'rs check transaction');

  //                         // Kết quả giao dịch khi gọi api thành công
  //                         const { id, resultCode, msg, transTime, createdAt } = rs;
  //                     },
  //                     fail: (err) => {
  //                         // Kết quả giao dịch khi gọi api thất bại
  //                         console.log(err, 'err check transaction');
  //                     }
  //                 });
  //             }
  //         }
  //         // Payment.checkTransaction({
  //         //     data: data.path,
  //         //     success: (rs) => {
  //         //         console.log(rs, 'rs check transaction');
  //         //         // Kết quả giao dịch khi gọi api thành công
  //         //         if (rs.resultCode === 0) {
  //         //             // Thanh toán đang được xử lý
  //         //             // console.log('ok', code);
  //         //             // handleConfirmOrder(form.getValues(), rs.orderId);
  //         //         }
  //         //     },
  //         //     fail: (err) => {
  //         //         console.log(err, 'err check transaction');
  //         //         // Kết quả giao dịch khi gọi api thất bại
  //         //         // setPaymentResult(err);
  //         //     }
  //         // });
  //     });

  //     return () => {
  //         events.removeAllListeners(EventName.OnDataCallback);
  //     };
  // }, []);

  const onReset = () => {
    // close app
    onResetAll();
  };

  const mCreateOrderZalo = useCreateOrderZaloMutation();

  const handleCreateOrderZalo = async () => {
    const dataOrder: any = {
      // desc: `Thanh toán đơn hàng ${fCurrency(checkout.total)}`,
      desc: `TEST ${fCurrency(checkout.total)}`,
      item: cart,
      //   amount: _.toNumber(checkout.total),
      extradata: JSON.stringify({
        // storeName: 'Cửa hàng A', // field này sẽ được truyền trực tiếp qua storeName (MoMo)
        // storeId: '123', // field này sẽ được truyền trực tiếp qua storeId (MoMo)
        // orderGroupId: '345', // field này sẽ được truyền trực tiếp qua orderGroupId (MoMo)
        // myTransactionId: '12345678', // transaction id riêng của hệ thống của bạn
        // notes: 'Đây là giá trị gửi thêm'
      }),
      method: JSON.stringify({
        id: 'BANK_SANDBOX',
        isCustom: false,
      }),
    };

    const dataMac = Object.keys(dataOrder)
      .sort() // sắp xếp key của Object data theo thứ tự từ điển tăng dần
      .map(
        (key) =>
          `${key}=${
            typeof dataOrder[key] === 'object' ? JSON.stringify(dataOrder[key]) : dataOrder[key]
          }`
      ) // trả về mảng dữ liệu dạng [{key=value}, ...]
      .join('&');

    // console.log(dataMac, 'dataMac');

    const payload = {
      machineId: 1,
      campaignId: 2,
      transactionType: 1,
      machineSessionId: new Date().getTime().toString(),
      totalAmount: checkout.total,
      products: cart.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        unitPrice: item.price,
      })),
      dataMac,
    };

    mCreateOrderZalo.mutate(payload, {
      async onSuccess(response, variables, context) {
        console.log(response, 'response create order zalo');

        // console.log(dd, 'data create order zalo');
        try {
          //   console.log(res, 'res create order zalo');
        } catch (error) {
          console.log(error, 'error create order');
          // Swal.fire({
          //     title: 'Thông báo',
          //     text: error.response?.data?.error?.message || 'Tạo đơn hàng thất bại!',
          //     icon: 'error',
          //     confirmButtonColor: theme.palette.primary.main
          // });
        }
      },
      onError(error) {
        console.log(error, 'error');
        // Swal.fire({
        //     title: 'Thông báo',
        //     text: error.response?.data?.error?.message || 'Tạo đơn hàng thất bại!',
        //     icon: 'error',
        //     confirmButtonColor: theme.palette.primary.main
        // });
      },
    });
  };

  const onCheckout = () => {
    onNextStep();
    handleCreateOrderZalo();
  };
  return (
    <Container maxWidth={'lg'} sx={{ mb: 15, mt: 2 }}>
      {/* <Typography variant="h4" sx={{ my: { xs: 3, md: 5 } }}>
                Checkout
            </Typography> */}

      {/* <Grid container justifyContent={completed ? 'center' : 'flex-start'}>
                <Grid xs={12} md={8}>
                    <CheckoutSteps activeStep={activeStep} steps={PRODUCT_CHECKOUT_STEPS} />
                </Grid>
            </Grid> */}

      {completed ? (
        <CheckoutOrderComplete open={completed} onReset={onReset} />
      ) : (
        <>
          {activeStep === 0 && (
            <CheckoutCart
              checkout={checkout}
              onNextStep={onCheckout}
              onDeleteCart={onDeleteCart}
              onApplyDiscount={onApplyDiscount}
              onIncreaseQuantity={onIncreaseQuantity}
              onDecreaseQuantity={onDecreaseQuantity}
            />
          )}

          {/* {activeStep === 1 && (
                        <CheckoutBillingAddress checkout={checkout} onBackStep={onBackStep} onCreateBilling={onCreateBilling} />
                    )}

                    {activeStep === 2 && billing && (
                        <CheckoutPayment
                            checkout={checkout}
                            onNextStep={onNextStep}
                            onBackStep={onBackStep}
                            onGotoStep={onGotoStep}
                            onApplyShipping={onApplyShipping}
                            onReset={onResetAll}
                        />
                    )} */}
        </>
      )}
    </Container>
  );
}
