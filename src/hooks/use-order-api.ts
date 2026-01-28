import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import axiosServices from 'src/utils/axios';

export type CreateOrderMutation = {
  machineId: number;
  paymentMethod: string;
  items: {
    productId: number;
    quantity: number;
  }[];
};

export const useCreateOrderMutation = () => {
  return useMutation<{ data: number }, AxiosError, CreateOrderMutation>({
    mutationFn: (data) => axiosServices.post('api/vmapp/orders/simple', data),
  });
};
