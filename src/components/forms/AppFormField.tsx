import { StyleSheet, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppTextInput, {
  type AppTextInputProps,
} from '../AppTextInput';
import ErrorMessage from './ErrorMessage';
import { theme } from '../../theme/theme';

export type AppFormFieldProps = Omit<
  AppTextInputProps,
  'value' | 'defaultValue' | 'onChangeText' | 'onBlur'
> & {
  name: string;
};

export default function AppFormField({
  name,
  ...props
}: AppFormFieldProps) {
  // TODO M08.3.3: read flat string values/change/blur/errors/touched through useFormikContext.
  // TODO M08.3.4: connect the input and render the matching ErrorMessage; do not duplicate state.
  const { values, handleChange, handleBlur, errors, touched } =
    useFormikContext<Record<string, string>>();

  const value = values[name] ?? '';
  const fieldError = errors[name];
  const error = typeof fieldError === 'string' ? fieldError : undefined;

  return (
    <View style={styles.container}>
      <AppTextInput
        {...props}
        value={value}
        onChangeText={handleChange(name)}
        onBlur={handleBlur(name)}
      />
      <ErrorMessage visible={Boolean(touched[name])} error={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xs,
  },
});