import { Box, Typography } from '@mui/material';

const FallbackComponent = (p) => {
  const { error } = p;
  return (
    <Box
      bgcolor={'#fff'}
      minHeight={'100vh'}
      flexDirection={'column'}
      flex={1}
      display={'flex'}
      justifyContent={'center'}
      alignItems={'center'}
      sx={{ overflowY: 'scroll' }}
    >
      <Typography variant={'h6'}>Something went wrong:</Typography>
      <Typography color={'error'} variant={'h6'}>
        {error.message}
      </Typography>
      <div style={{ width: '100%', padding: '1rem' }}>
        <Typography variant="caption" textAlign={'center'} color={'error'}>
          {error.stack}
        </Typography>
      </div>
    </Box>
  );
};
export default FallbackComponent;
