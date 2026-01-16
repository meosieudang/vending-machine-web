import { create } from 'zustand';
import sum from 'lodash/sum';
import uniq from 'lodash/uniq';
import uniqBy from 'lodash/uniqBy';
import axios from 'src/utils/axios';
import { IProductState, ICheckoutCartItem, IProduct } from 'src/types/product';
import { toast } from 'src/components/snackbar';

// ----------------------------------------------------------------------

const initialState: IProductState = {
    products: [],
    product: null,
    checkout: {
        activeStep: 0,
        cart: [],
        subTotal: 0,
        total: 0,
        discount: 0,
        shipping: 0,
        billing: null,
        totalItems: 0
    },
    productsStatus: {
        loading: false,
        empty: false,
        error: null
    },
    productStatus: {
        loading: false,
        error: null
    }
};

// ----------------------------------------------------------------------

export const useProductStore = create<
    IProductState & {
        getProducts: () => Promise<void>;
        getProduct: (productId: IProduct) => void;
        getCart: (cart: ICheckoutCartItem[]) => void;
        addToCart: (product: ICheckoutCartItem) => void;
        deleteCart: (id: string) => void;
        resetCart: () => void;
        backStep: () => void;
        nextStep: () => void;
        gotoStep: (step: number) => void;
        increaseQuantity: (id: string) => void;
        decreaseQuantity: (id: string) => void;
        createBilling: (billing: any) => void;
        applyDiscount: (discount: number) => void;
        applyShipping: (shipping: number) => void;
    }
>((set, get) => ({
    ...initialState,

    // GET PRODUCTS
    getProducts: async () => {
        set((state) => ({
            productsStatus: { ...state.productsStatus, loading: true, error: null }
        }));
        try {
            const res = await axios.get('api/miniapp/vendingmachineitems?machineId=1&productType=1&campaignId=2');
            console.log(res.data, 'res');

            set({
                products: res.data,
                productsStatus: {
                    loading: false,
                    empty: !res.data.length,
                    error: null
                }
            });
        } catch (error) {
            set({
                productsStatus: { loading: false, empty: false, error }
            });
        }
    },

    // GET PRODUCT
    // getProduct: async (productId: string) => {
    //     set((state) => ({
    //         productStatus: { ...state.productStatus, loading: true, error: null }
    //     }));
    //     try {
    //         const res = await axios.get(`api/miniapp/product/get_product_by_id?productId=${productId}`);
    //         set({
    //             product: res.data.product,
    //             productStatus: { loading: false, error: null }
    //         });
    //     } catch (error) {
    //         set({
    //             productStatus: { loading: false, error }
    //         });
    //     }
    // },

    getProduct: (product: IProduct) => {
        set((state) => ({
            productStatus: { ...state.productStatus, loading: true, error: null }
        }));
        set({
            product: product,
            productStatus: { loading: false, error: null }
        });
    },

    // CHECKOUT
    getCart: (cart) => {
        const subTotal = sum(cart.map((p) => p.price * p.quantity));
        const totalItems = sum(cart.map((p) => p.quantity));
        set((state) => ({
            checkout: {
                ...state.checkout,
                cart,
                subTotal,
                totalItems,
                total: subTotal - state.checkout.discount + state.checkout.shipping
            }
        }));
    },

    addToCart: (newProduct) => {
        set((state) => {
            const cart = state.checkout.cart;
            const exist = cart.find((p) => p.id === newProduct.id);
            const isMaxQuantity = exist && exist.quantity >= newProduct.available;

            if (isMaxQuantity) {
                toast.error('Số lượng vượt quá số lượng có sẵn');
                return {};
            }
            let updatedCart = exist
                ? cart.map((p) =>
                      p.id === newProduct.id
                          ? {
                                ...p,
                                colors: uniq([...p.colors, ...newProduct.colors]),
                                quantity: p.quantity + 1
                            }
                          : p
                  )
                : [...cart, newProduct];

            updatedCart = uniqBy(updatedCart, 'id');
            const totalItems = sum(updatedCart.map((p) => p.quantity));

            return {
                checkout: {
                    ...state.checkout,
                    cart: updatedCart,
                    totalItems
                }
            };
        });
    },

    deleteCart: (id) =>
        set((state) => ({
            checkout: {
                ...state.checkout,
                cart: state.checkout.cart.filter((p) => p.id !== id)
            }
        })),

    resetCart: () =>
        set((state) => ({
            checkout: {
                ...state.checkout,
                cart: [],
                billing: null,
                activeStep: 0,
                total: 0,
                subTotal: 0,
                discount: 0,
                shipping: 0,
                totalItems: 0
            }
        })),

    backStep: () =>
        set((state) => ({
            checkout: { ...state.checkout, activeStep: state.checkout.activeStep - 1 }
        })),

    nextStep: () =>
        set((state) => ({
            checkout: { ...state.checkout, activeStep: state.checkout.activeStep + 1 }
        })),

    gotoStep: (step) =>
        set((state) => ({
            checkout: { ...state.checkout, activeStep: step }
        })),

    increaseQuantity: (id) =>
        set((state) => ({
            checkout: {
                ...state.checkout,
                cart: state.checkout.cart.map((p) => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p))
            }
        })),

    decreaseQuantity: (id) =>
        set((state) => ({
            checkout: {
                ...state.checkout,
                cart: state.checkout.cart.map((p) => (p.id === id ? { ...p, quantity: p.quantity - 1 } : p))
            }
        })),

    createBilling: (billing) =>
        set((state) => ({
            checkout: { ...state.checkout, billing }
        })),

    applyDiscount: (discount) =>
        set((state) => ({
            checkout: {
                ...state.checkout,
                discount,
                total: state.checkout.subTotal - discount + state.checkout.shipping
            }
        })),

    applyShipping: (shipping) =>
        set((state) => ({
            checkout: {
                ...state.checkout,
                shipping,
                total: state.checkout.subTotal - state.checkout.discount + shipping
            }
        }))
}));
