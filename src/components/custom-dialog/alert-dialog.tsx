// @mui
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
//
import { ConfirmDialogProps } from './types';
import Iconify from '../iconify';

// ----------------------------------------------------------------------

export default function AlertDialog({
    title,
    content,
    action,
    open,
    onClose,
    disabled,
    hideCancelButton = false,
    dialogActionsSx,
    ...other
}: ConfirmDialogProps) {
    return (
        <Dialog fullWidth maxWidth="xs" open={open} onClose={onClose} {...other} sx={{ justifyContent: 'center' }}>
            <DialogTitle
                sx={{
                    pb: 2,
                    textAlign: 'center',
                    textTransform: 'uppercase',
                    color: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    gap: 1
                }}
            >
                <Iconify icon="line-md:close-circle-filled" sx={{ width: 66, height: 66, alignSelf: 'center' }} />
                {title}
            </DialogTitle>

            {content && <DialogContent sx={{ typography: 'body2', textAlign: 'center' }}> {content} </DialogContent>}

            <DialogActions sx={{ justifyContent: 'center', gap: 2, ...dialogActionsSx }}>
                {action}

                {!hideCancelButton && (
                    <Button fullWidth disabled={disabled} variant="contained" color="primary" onClick={onClose}>
                        Đóng
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
}
