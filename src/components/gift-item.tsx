import { Divider, Stack, Typography, useTheme } from '@mui/material';
import { BASE_URL_IMG } from '../constant';
import giftIcon from '../static/icons/gift.png';
import photoIcon from '../static/icons/photo.png';
import { Gift } from '../types/api';
import dayjs from 'dayjs';

interface Props extends Gift {
    createdDate?: string;
    useImgDefaultProduct?: boolean;
}
const GiftItem = ({ giftName, quantity, createdDate, giftWinImage, useImgDefaultProduct }: Props) => {
    const theme = useTheme();
    return (
        <Stack
            spacing={2}
            p={1}
            direction={'row'}
            border={1}
            borderColor={theme.palette.action.disabled}
            borderRadius={2}
            alignItems={'center'}
        >
            <Stack>
                <img
                    src={Boolean(giftWinImage) ? `${BASE_URL_IMG}${giftWinImage}` : useImgDefaultProduct ? photoIcon : giftIcon}
                    height={60}
                    width={60}
                    style={{ alignSelf: 'center' }}
                />
            </Stack>
            <Divider
                orientation="vertical"
                variant="middle"
                flexItem
                sx={{ borderStyle: 'dashed', borderColor: theme.palette.action.disabled }}
            />
            <Stack flex={2} gap={0.5}>
                <Typography variant="body2">{giftName}</Typography>
                <Typography variant="body2">{`SL: ${quantity}`}</Typography>
                {Boolean(createdDate) && (
                    <Typography variant="body2">{`Ngày đổi: ${dayjs(createdDate).format('DD/MM/YYYY HH:mm')}`}</Typography>
                )}
            </Stack>
        </Stack>
    );
};

export default GiftItem;
