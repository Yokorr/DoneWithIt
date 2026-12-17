import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import { theme } from '../theme/theme';
import type { CategoryOptionProps } from './AppModalPicker';

export default function CategoryPickerItem({ item, selected, onPress }: CategoryOptionProps) {
  // TODO M09.2.1: render theme-based category icon/label, responsive cell and visible pressed/selected feedback.
  // TODO M09.2.2: connect onPress, button role, accessible label and selected state.
  return (
    <Pressable
      onPress={() => onPress()}
      accessibilityRole="button"
      accessibilityLabel={item.label}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.tile,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
    >
      <Icon name={item.icon} />
      <AppText style={[styles.label, selected && styles.selectedLabel]}>
        {item.label}
      </AppText>
      {selected ? <AppText style={styles.selectedIndicator}>Selected</AppText> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    minWidth: 0,
    minHeight: 112,
    margin: theme.spacing.xs,
    padding: theme.spacing.md,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: theme.colors.muted,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
  },
  selected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.selected,
  },
  pressed: {
    opacity: 0.65,
  },
  label: {
    width: '100%',
    textAlign: 'center',
  },
  selectedLabel: {
    fontWeight: '700',
  },
  selectedIndicator: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary,
    textAlign: 'center',
  },
});
