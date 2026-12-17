import { Image, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import AppText from './AppText';
import Icon, { type IconName } from './Icon';
import { theme } from '../theme/theme';

export type ListItemProps = {
  title: string;
  subtitle?: string;
  image?: ImageSourcePropType;
  icon?: IconName;
  onPress?: () => void;
  selected?: boolean;
  showChevron?: boolean;
  titleNumberOfLines?: number;
  subtitleNumberOfLines?: number;
};

export default function ListItem({
  title,
  subtitle,
  image,
  icon,
  onPress,
  selected = false,
  showChevron = false,
  titleNumberOfLines = 1,
  subtitleNumberOfLines = 2,
}: ListItemProps) {
  // TODO M09.1.1: accept optional chevron and line-limit props without breaking existing callers.
  // TODO M09.1.2: constrain flexible text, preserve fixed media and add tail ellipses.
  // TODO M09.1.3: render a decorative trailing chevron only on actionable rows when requested.
  const content = (
    <View style={[styles.row, selected && styles.selected]}>
      {image ? (
        <Image source={image} style={styles.image} resizeMode="cover" accessible={false} />
      ) : icon ? (
        <View style={styles.fixed}>
          <Icon name={icon} />
        </View>
      ) : null}
      <View style={styles.copy}>
        <AppText style={styles.title} numberOfLines={titleNumberOfLines} ellipsizeMode="tail">
          {title}
        </AppText>
        {subtitle ? (
          <AppText style={styles.subtitle} numberOfLines={subtitleNumberOfLines} ellipsizeMode="tail">
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {showChevron && onPress ? (
        <View style={styles.fixed}>
          <Icon
            name="chevron-forward"
            size={24}
            color={theme.colors.muted}
            backgroundColor="transparent"
          />
        </View>
      ) : null}
    </View>
  );

  return onPress ? (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={subtitle ? title + '. ' + subtitle : title}
      accessibilityState={{ selected }}
      style={({ pressed }) => pressed && styles.pressed}
    >
      {content}
    </Pressable>
  ) : (
    content
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    gap: 12,
    backgroundColor: theme.colors.surface,
  },
  image: { width: 56, height: 56, borderRadius: 28, flexShrink: 0 },
  fixed: { flexShrink: 0 },
  copy: { flex: 1, minWidth: 0, gap: theme.spacing.xs },
  title: { fontWeight: '600' },
  subtitle: { color: theme.colors.muted },
  selected: { backgroundColor: theme.colors.selected },
  pressed: { opacity: 0.65 },
});
