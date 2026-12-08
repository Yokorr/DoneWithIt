import { Image, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { AppText, Icon, type IconName } from '../provided/m05/Prerequisites';

export type ListItemProps = {
  title: string;
  subtitle?: string;
  image?: ImageSourcePropType;
  icon?: IconName;
  onPress?: () => void;
  selected?: boolean;
};

export default function ListItem({
  title,
  subtitle,
  image,
  icon,
  onPress,
  selected = false,
}: ListItemProps) {
  const leading = image ? (
    <Image source={image} style={styles.avatar} accessible={false} />
  ) : icon ? (
    <Icon name={icon} />
  ) : null;

  const copy = (
    <View style={styles.copy}>
      <AppText style={styles.title}>{title}</AppText>
      {subtitle ? <AppText variant="caption">{subtitle}</AppText> : null}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={{ selected }}
        style={({ pressed }) => [
          styles.row,
          selected && styles.selected,
          pressed && styles.pressed,
        ]}
      >
        {leading}
        {copy}
      </Pressable>
    );
  }

  return (
    <View
      accessibilityState={selected ? { selected: true } : undefined}
      style={[styles.row, selected && styles.selected]}
    >
      {leading}
      {copy}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 72,
    padding: 16,
    gap: 12,
    backgroundColor: '#ffffff',
  },
  selected: {
    backgroundColor: '#e4eff0',
  },
  pressed: {
    opacity: 0.65,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontWeight: '600',
  },
});