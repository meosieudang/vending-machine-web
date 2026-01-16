import { Avatar, Box, Button, Card, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { paper } from 'src/theme/css';
import { renderCurrentMoment } from '../utils/datetime';
import { useProfileStore } from 'src/zustand/use-profile-store';
import { useRouter } from 'src/hooks/use-router';

const Home = () => {
  const { profile } = useProfileStore();
  const { userInfoZalo: user, phoneNumberZalo } = profile ?? {};
  const router = useRouter();
  const theme = useTheme();
  console.log(user, 'user');

  const onPressSampling = async () => {
    // router('/sampling', { replace: true });
  };

  const onPressProduct = async () => {
    router.push('/product', { replace: true });
  };

  return (
    <>
      <Card sx={{ ...paper({ theme }), height: '100vh' }}>
        <Box
          height={'70vh'}
          gap={1}
          display="flex"
          flex="1 1 auto"
          flexDirection="column"
          justifyContent="center"
          alignItems={'center'}
          m={2}
        >
          <Stack spacing={1} alignItems={'center'} justifyItems={'center'} mb={2}>
            <Typography variant="h6" textAlign={'center'}>
              {'Chào mừng đến với CRE Zone'}
            </Typography>
            <Typography variant="subtitle2" textAlign={'center'}>
              {'Khám phá, mua sắm và nhận mẫu thử miễn phí cùng CREASIA'}
            </Typography>
          </Stack>

          <Button sx={{ mt: 1, width: '50%' }} variant="outlined" onClick={onPressSampling}>
            {'Sampling'}
          </Button>
          <Button sx={{ mt: 1, width: '50%' }} variant="contained" onClick={onPressProduct}>
            {'Sản phẩm'}
          </Button>
        </Box>
      </Card>
    </>
  );
};

export default Home;
