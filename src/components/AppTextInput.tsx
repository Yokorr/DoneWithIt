import { Platform, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { theme } from '../theme/theme';
import { typography } from '../theme/typography';
import Icon, { type IconName } from './Icon';

export type AppTextInputProps = TextInputProps & { icon?: IconName };

export default function AppTextInput({
  icon,
  multiline,
  placeholderTextColor,
  style,
  ...props
}: AppTextInputProps) {
  return (
    <View style={[styles.container, multiline && styles.multilineContainer]}>
      {icon ? <Icon name={icon} size={28} /> : null}
      <TextInput
        {...props}
        multiline={multiline}
        placeholderTextColor={placeholderTextColor ?? theme.colors.muted}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[
          typography.body,
          styles.input,
          multiline && styles.multilineInput,
          style,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    minHeight: 52,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.small,
    backgroundColor: theme.colors.surface,
  },
  multilineContainer: {
    alignItems: 'flex-start',
    minHeight: 112,
    paddingVertical: 12,
  },
  input: {
    flex: 1,
    color: theme.colors.text,
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif', default: 'sans-serif' }),
    paddingVertical: 10,
  },
  multilineInput: {
    minHeight: 88,
    paddingVertical: 0,
  },
});