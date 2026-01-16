import { Box } from '@mui/material';
import { paper } from 'src/theme/css';
import { useTheme } from '@mui/material/styles';

type BoxContainerProps = {
    children: React.ReactNode;
};

const BoxContainer = ({ children }: BoxContainerProps) => {
    const theme = useTheme();
    return (
        <Box
            sx={{
                ...paper({ theme }),
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                height: '100vh'
            }}
        >
            {children}
        </Box>
    );
};

export default BoxContainer;
