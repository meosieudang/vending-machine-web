// @mui
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
// utils
import { fCurrency } from 'src/utils/format-number';
// types
import { ICheckoutCartItem } from 'src/types/product';
// components
import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
// import { ColorPreview } from 'src/components/color-utils';
//
import { IncrementerButton } from '../_common';

// ----------------------------------------------------------------------

type CheckoutProductListRowProps = {
    row: ICheckoutCartItem;
    onDelete: VoidFunction;
    onDecrease: VoidFunction;
    onIncrease: VoidFunction;
};

export default function CheckoutCartProduct({ row, onDelete, onDecrease, onIncrease }: CheckoutProductListRowProps) {
    const { name, size, price, colors, coverUrl, quantity, available } = row;

    return (
        <TableRow>
            <TableCell sx={{ display: 'flex', alignItems: 'center' }}>
                <Avatar variant="rounded" alt={name} src={coverUrl} sx={{ width: 64, height: 64, mr: 2 }} />

                <Stack gap={1}>
                    <Stack>
                        <Typography noWrap variant="subtitle2" sx={{ maxWidth: 240 }}>
                            {name}
                        </Typography>
                        <Typography variant="subtitle2">{fCurrency(price)}</Typography>
                    </Stack>

                    <Typography variant="subtitle1">{fCurrency(price * quantity)}</Typography>
                </Stack>
            </TableCell>

            <TableCell padding="none">
                <Box sx={{ width: 88, textAlign: 'right' }}>
                    <IncrementerButton
                        quantity={quantity}
                        onDecrease={onDecrease}
                        onIncrease={onIncrease}
                        disabledDecrease={quantity <= 1}
                        disabledIncrease={quantity >= available}
                    />

                    {/* <Typography variant="caption" component="div" sx={{ color: 'text.secondary', mt: 1 }}>
                        available: {available}
                    </Typography> */}

                    <IconButton onClick={onDelete} sx={{ mt: 1 }}>
                        <Iconify icon="solar:trash-bin-trash-bold" color="error.main" />
                    </IconButton>
                </Box>
            </TableCell>
        </TableRow>
    );
}
