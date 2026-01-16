// import { useMutation, useQuery } from '@tanstack/react-query';
// import axiosServices from 'src/utils/axios';
// import { AxiosError } from 'axios';
// import { useGlobalValue } from 'src/components/app';
// import { ResponseNetwork, VNMOutletResponse, VNMRegisterResponse } from 'src/types/api';

// export const useGetOutletQuery = () => {
//     const query = useQuery({
//         queryKey: ['useGetOutletQuery'],
//         queryFn: () => axiosServices.get('api/miniapp/vnmschooltour/get_outlet')
//     });
//     return {
//         ...query,
//         data: query.data as unknown as ResponseNetwork<VNMOutletResponse[]>
//     };
// };

// export const useGetRegisterQuery = () => {
//     const [{ userInfoZalo, phoneNumberZalo }] = useGlobalValue();
//     const zaloId = userInfoZalo?.id;
//     const query = useQuery({
//         queryKey: ['useGetRegisterQuery', phoneNumberZalo, zaloId],
//         queryFn: () => axiosServices.get('api/miniapp/vnmschooltour/get_register', { params: { mobile: phoneNumberZalo, zaloId } }),
//         enabled: !!phoneNumberZalo && !!zaloId
//     });

//     return {
//         ...query,
//         data: query.data as unknown as ResponseNetwork<VNMRegisterResponse[]>
//     };
// };

// export const useGetDetailRegisterQuery = (sellid: number) => {
//     const query = useQuery({
//         queryKey: ['useGetDetailRegisterQuery', sellid],
//         queryFn: () => axiosServices.get('api/miniapp/vnmschooltour/getqrcode', { params: { sellid } }),
//         enabled: !!sellid
//     });
//     return {
//         ...query,
//         data: query.data as unknown as string
//     };
// };

// type CreateCustomerMutation = {
//     phoneNumber: string;
//     fullName: string;
//     fullNameOther: string;
//     zaloUserId: string;
//     shopId: number | string;
//     deviceId: string | null;
//     customerRelationship: string;
// };
// export const useCreateCustomerMutation = () => {
//     return useMutation<{ data: number }, AxiosError, CreateCustomerMutation>({
//         mutationFn: (data) => axiosServices.post('api/miniapp/vnmschooltour/create_customer_info', data)
//     });
// };
