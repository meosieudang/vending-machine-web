// @mui
import { DialogProps } from '@mui/material/Dialog';
import { SxProps } from '@mui/material/styles';

// ----------------------------------------------------------------------

export type ConfirmDialogProps = Omit<DialogProps, 'title' | 'content'> & {
    title: React.ReactNode;
    content?: React.ReactNode;
    action?: React.ReactNode;
    onClose: VoidFunction;
    disabled?: boolean;
    hideCancelButton?: boolean;
    dialogActionsSx?: SxProps;
};
