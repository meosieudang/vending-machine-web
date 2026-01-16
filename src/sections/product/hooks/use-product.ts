import { useCallback } from 'react';
import { useProductStore } from 'src/zustand/product';
import { PRODUCT_CHECKOUT_STEPS } from 'src/_mock/_product';
// import { paths } from 'src/routes/paths';
// import { useRouter } from 'src/routes/hook';
import { IAddressItem } from 'src/types/address';
import { ICheckoutCartItem } from 'src/types/product';
import { useRouter } from 'src/hooks/use-router';

// ----------------------------------------------------------------------

export default function useProduct() {
  const router = useRouter();

  const {
    products,
    product,
    checkout,
    productsStatus,
    productStatus,
    addToCart,
    deleteCart,
    resetCart,
    gotoStep,
    nextStep,
    backStep,
    createBilling,
    applyDiscount,
    applyShipping,
    increaseQuantity,
    decreaseQuantity,
  } = useProductStore();

  const completed = checkout.activeStep === PRODUCT_CHECKOUT_STEPS.length;

  const onNextStep = useCallback(() => {
    nextStep();
  }, [nextStep]);

  const onBackStep = useCallback(() => {
    backStep();
  }, [backStep]);

  const onGotoStep = useCallback(
    (step: number) => {
      gotoStep(step);
    },
    [gotoStep]
  );

  const onDeleteCart = useCallback(
    (productId: string) => {
      deleteCart(productId);
    },
    [deleteCart]
  );

  const onIncreaseQuantity = useCallback(
    (productId: string) => {
      increaseQuantity(productId);
    },
    [increaseQuantity]
  );

  const onDecreaseQuantity = useCallback(
    (productId: string) => {
      decreaseQuantity(productId);
    },
    [decreaseQuantity]
  );

  const onCreateBilling = useCallback(
    (address: IAddressItem) => {
      createBilling(address);
      nextStep();
    },
    [createBilling, nextStep]
  );

  const onResetBilling = useCallback(() => {
    createBilling(null);
  }, [createBilling]);

  const onAddCart = useCallback(
    (newProduct: ICheckoutCartItem) => {
      addToCart(newProduct);
    },
    [addToCart]
  );

  const onApplyDiscount = useCallback(
    (value: number) => {
      if (checkout.cart.length) {
        applyDiscount(value);
      }
    },
    [checkout.cart.length, applyDiscount]
  );

  const onApplyShipping = useCallback(
    (value: number) => {
      applyShipping(value);
    },
    [applyShipping]
  );

  const onResetAll = useCallback(() => {
    if (completed) {
      resetCart();
      router.push('/product', { replace: true });
    }
  }, [completed, resetCart, router]);

  return {
    products,
    product,
    checkout,
    completed,
    productsStatus,
    productStatus,
    //
    onResetAll,
    onAddCart,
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
  };
}
