import { useFormContext, Controller } from 'react-hook-form';
// @mui
import Checkbox, { CheckboxProps } from '@mui/material/Checkbox';
import FormGroup from '@mui/material/FormGroup';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormControlLabel, { FormControlLabelProps, formControlLabelClasses } from '@mui/material/FormControlLabel';
import { Stack } from '@mui/material';

// ----------------------------------------------------------------------

interface RHFCheckboxProps extends Omit<FormControlLabelProps, 'control'> {
    name: string;
    helperText?: React.ReactNode;
    checkboxProps?: CheckboxProps;
}

export function RHFCheckbox({ name, helperText, checkboxProps, ...other }: RHFCheckboxProps) {
    const { control } = useFormContext();

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState: { error } }) => (
                <div>
                    <FormControlLabel control={<Checkbox {...field} checked={field.value ?? false} {...checkboxProps} />} {...other} />

                    {(!!error || helperText) && <FormHelperText error={!!error}>{error ? error?.message : helperText}</FormHelperText>}
                </div>
            )}
        />
    );
}

// ----------------------------------------------------------------------

interface RHFMultiCheckboxProps extends Omit<FormControlLabelProps, 'control' | 'label'> {
    name: string;
    options: { label: string; value: any; [key: string]: any }[];
    row?: boolean;
    label?: string;
    spacing?: number;
    helperText?: React.ReactNode;
    handleOtherChange?: (value: any, index: number) => void;
    renderOther?: (option: { label: string; value: any; [key: string]: any }, index: number) => React.ReactNode;
}

export function RHFMultiCheckbox({
    row,
    name,
    label,
    options,
    spacing,
    helperText,
    sx,
    handleOtherChange,
    renderOther,
    ...other
}: RHFMultiCheckboxProps) {
    const { control } = useFormContext();

    const getSelected = (selectedItems: string[], item: string) => {
        return selectedItems?.includes(item) ? selectedItems.filter((value) => value !== item) : [...selectedItems, item];
    };

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState: { error } }) => (
                <FormControl component="fieldset">
                    {label && (
                        <FormLabel component="legend" sx={{ typography: 'body2' }}>
                            {label}
                        </FormLabel>
                    )}

                    <FormGroup
                        sx={{
                            ...(row && {
                                flexDirection: 'row'
                            }),
                            [`& .${formControlLabelClasses.root}`]: {
                                '&:not(:last-of-type)': {
                                    mb: spacing || 0
                                },
                                ...(row && {
                                    mr: 0,
                                    '&:not(:last-of-type)': {
                                        mr: spacing || 2
                                    }
                                })
                            },
                            ...sx
                        }}
                    >
                        {options.map((option, index) => (
                            <Stack spacing={1} key={option.value}>
                                <FormControlLabel
                                    key={option.value}
                                    control={
                                        <Checkbox
                                            checked={field.value?.includes(option.value) ?? false}
                                            onChange={() => {
                                                field.onChange(getSelected(field.value, option.value));
                                                handleOtherChange?.(getSelected(field.value, option.value), index);
                                            }}
                                        />
                                    }
                                    label={option.label}
                                    {...other}
                                />

                                {renderOther && renderOther(option, index)}
                            </Stack>
                        ))}
                    </FormGroup>

                    {(!!error || helperText) && (
                        <FormHelperText error={!!error} sx={{ mx: 0 }}>
                            {error ? error?.message : helperText}
                        </FormHelperText>
                    )}
                </FormControl>
            )}
        />
    );
}
