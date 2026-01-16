// import { Box, Button, Stack, Typography } from '@mui/material';
// import error from '../static/icons/error.png';
// // import Container from './Container';

// const ErrorScreen = ({ onRetry, errorText = '' }) => {
//     const navi = useNavigate();

//     const onCloseApp = async () => {
//         navi('/', { replace: true });
//     };

//     return (
//         <Page>
//             <Header title={'CRE Zone'} />
//             <Box flex={1} />
//             <Box flex={4}>
//                 <img src={error} />
//             </Box>
//             <Box flex={3}>
//                 <Stack direction={'column'} spacing={3}>
//                     <Typography variant="h6" textAlign={'center'}>{`Opps`}</Typography>
//                     <Typography textAlign={'center'}>{errorText || 'Không tìm thấy dữ liệu!'}</Typography>
//                     <Stack p={2} direction={'row'} alignItems={'center'} justifyContent={'center'} spacing={2}>
//                         <Button onClick={onCloseApp} variant="outlined">
//                             Trở về trang chủ
//                         </Button>
//                         <Button variant="contained" onClick={onRetry}>{`Thử lại`}</Button>
//                     </Stack>
//                 </Stack>
//             </Box>
//         </Page>
//     );
// };

// export default ErrorScreen;
