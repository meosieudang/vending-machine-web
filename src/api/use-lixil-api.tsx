import { useMutation, useQuery } from '@tanstack/react-query';
import axiosServices from 'src/utils/axios';
import { ISurvey, CreateCustomerType, CheckUniqueCustomerType } from 'src/types';
import { ResponseNetwork } from 'src/types/api';
//
export const useGetSurvey = (campaignId: string) => {
    const query = useQuery({
        queryKey: ['useGetSurvey'],
        queryFn: () =>
            axiosServices.get('api/miniapp/selloutconsumer/get_survey', {
                params: {
                    campaignId
                }
            }),
        enabled: !!campaignId
    });
    return {
        ...query,
        data: query.data as unknown as ISurvey[]
    };
};

export const useGetTermCondition = (campaignId: string) => {
    const query = useQuery({
        queryKey: ['useGetTermCondition'],
        queryFn: () => axiosServices.get('api/miniapp/selloutconsumer/get_termsandconditions', { params: { campaignId } }),
        enabled: !!campaignId
    });
    return {
        ...query,
        data: query.data as unknown as ResponseNetwork<string>
    };
};

export const useCheckUniqueCustomer = () => {
    return useMutation({
        mutationFn: (data: CheckUniqueCustomerType) =>
            axiosServices.get<{ message: string | null }>('api/miniapp/selloutconsumer/checkunique', { params: data })
    });
};

export const useCreateCustomer = () => {
    return useMutation({
        mutationFn: (data: CreateCustomerType) => axiosServices.post('api/miniapp/selloutconsumer/create_customer_info', data)
    });
};

export const useCreateOrderZaloMutation = () => {
    return useMutation({
        mutationFn: (data: any) => axiosServices.post('api/miniapp/vendingtransactions/create_order', data)
    });
};
