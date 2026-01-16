import { useMutation, useQuery } from '@tanstack/react-query';
import {
    Confirm,
    ConfirmTBWARequest,
    CreateRedeem,
    GetOutletResponse,
    QRCodeData,
    ResponseLoyalty,
    ResponseLoyaltyTotal,
    ResponseLuckyGift,
    ResponseNetwork,
    ResponseReward,
    ResponseSchemeGift
} from '../types/api';
import axiosServices from '../utils/axios';
import { AxiosError } from 'axios';
import { TYPE } from '../constant';
import { toast } from 'src/components/snackbar';

export const useGetDataFromQRCode = ({ orderCode }) => {
    return useQuery<QRCodeData>({
        queryKey: [`getDataFromQRCode_${orderCode}`],
        queryFn: () =>
            axiosServices.get(`api/miniapp/cregift/get`, {
                params: { orderCode }
            }),
        enabled: Boolean(orderCode),
        retry: 0
    });
};

export const useGetDataLuckyGift = ({ orderCodeLucky, onSuccessGetDataLuckyGift }) => {
    return useMutation<ResponseLuckyGift>({
        mutationFn: () =>
            axiosServices.get(`api/miniapp/cregift/getluckydrawgift`, {
                params: { orderCode: orderCodeLucky }
            }),
        onSuccess(data, variables, context) {
            onSuccessGetDataLuckyGift?.(data);
        }
    });
};

export const useGetSchemeGift = ({ orderCode }) => {
    return useQuery<ResponseSchemeGift>({
        queryKey: [`getSchemeGift_${orderCode}`],
        queryFn: () =>
            axiosServices.get(`api/miniapp/cregift/getschemegift_recommend`, {
                params: { orderCode: orderCode }
            }),
        enabled: Boolean(orderCode),
        retry: 0
    });
};

export const useGetLoyaltyPointTotal = ({ zaloId }) => {
    return useQuery<ResponseLoyaltyTotal>({
        queryKey: [`getloyaltypoint_total_${zaloId}`],
        queryFn: () =>
            axiosServices.get(`api/miniapp/creloyalty/getloyaltypoint_total`, {
                params: { id: zaloId }
            }),
        enabled: Boolean(zaloId),
        retry: 0
    });
};

export const useGetReward = ({ campaignId }) => {
    return useQuery<ResponseReward>({
        queryKey: [`getloyaltygift_${campaignId}`],
        queryFn: () =>
            axiosServices.get(`api/miniapp/creloyalty/getloyaltygift`, {
                params: { campaignId }
            }),
        enabled: Boolean(campaignId),
        retry: 0
    });
};

// MUTATION
export const useConfirmMutation = ({ confirmSuccess }) => {
    return useMutation<{ data: number }, AxiosError, Confirm & { type?: TYPE }>({
        mutationFn: (d) => axiosServices.post('api/miniapp/cregift/confirm', d),
        onSuccess(data, variables, context) {
            if (Number(data.data) > 0) {
                confirmSuccess?.(variables);
            } else {
                toast.error('Vui lòng liên hệ PG!');
            }
        },
        onError(error, variables, context) {
            toast.error(_.get(error, 'response.data.error.message') || error.message);
        }
    });
};

export const useConfirmTBWAMutation = ({ confirmSuccess }) => {
    return useMutation<{ data: number }, AxiosError, ConfirmTBWARequest>({
        mutationFn: (d) => axiosServices.post('/api/miniapp/cregift/create_sellout_withoutordercode', d),
        onSuccess(data, variables, context) {
            if (Number(data.data) > 0) {
                confirmSuccess?.(variables);
            } else {
                toast.error('Vui lòng liên hệ PG!');
            }
        },
        onError(error, variables, context) {
            toast.error(_.get(error, 'response.data.error.message') || error.message);
        }
    });
};

export const useCheckPhoneNumber = ({ success }: { success: (isValid: boolean, dataHookForm) => void }) => {
    return useMutation<{ data: any; status: string }, AxiosError, { mobile: string; campaignId?: string; dataHookForm }>({
        mutationFn: ({ mobile, campaignId }) =>
            axiosServices.get('/api/miniapp/cregift/get_phonenumber_valid_to_claim_gifts', {
                params: {
                    mobile,
                    campaignId
                }
            }),
        onSuccess(data, variables, context) {
            console.log(data.data);

            if (data.status === 'success') {
                success?.(data.data as boolean, variables.dataHookForm as any);
            } else {
                toast.error(`Vui lòng liên hệ PG!`);
            }
        },
        onError(error, variables, context) {
            toast.error(_.get(error, 'response.data.error.message') || error.message);
        }
    });
};

export const useCreateRedeemMutation = ({ createRedeemSuccess }) => {
    return useMutation<{ data: number }, AxiosError, CreateRedeem>({
        mutationFn: (d) => axiosServices.post('api/miniapp/creloyalty/createredeem', d),
        onSuccess(data, variables, context) {
            console.log(data, 'res data');

            if (Number(data.data) > 0) {
                toast.success('Đổi thành công');
                createRedeemSuccess?.();
            } else {
                toast.error(`Vui lòng liên hệ PG!`);
            }
        },
        onError(error, variables, context) {
            console.log(error, 'err');
            toast.error(_.get(error, 'response.data.error.message') || error.message);
        }
    });
};
