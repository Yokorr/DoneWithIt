import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import Icon, { type IconName } from './Icon';
import type { Category } from '../data/categories';
import { theme } from '../theme/theme';

export type AppPickerProps = {
  selectedItem: Category | null;
  onPress: () => void;
  placeholder?: string;
  icon?: IconName;
  accessibilityLabel: string;
};

export default function AppPicker({
  selectedItem,
  onPress,
  placeholder = 'Choose a category',
  icon,
  accessibilityLabel,
}: AppPickerProps) {
  // TODO M07.2.1: show the controlled selected label or placeholder and optional leading Icon.
  // TODO M07.2.2: connect onPress, accessibility value/hint and visible pressed feedback.
  const displayLabel = selectedItem?.label ?? placeholder;
  const leadingIcon = selectedItem?.icon ?? icon;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ text: displayLabel }}
      accessibilityHint="Opens category choices"
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      {leadingIcon ? <Icon name={leadingIcon} size={28} /> : null}
      <AppText style={[styles.label, !selectedItem && styles.placeholder]}>
        {displayLabel}
      </AppText>
      <Icon
        name="chevron-down"
        size={24}
        color={theme.colors.muted}
        backgroundColor="transparent"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    minHeight: 52,
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.small,
  },
  pressed: {
    opacity: 0.65,
  },
  label: {
    flex: 1,
    color: theme.colors.text,
  },
  placeholder: {
    color: theme.colors.muted,
  },
});