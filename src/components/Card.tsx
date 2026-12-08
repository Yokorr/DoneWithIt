import { Image, Platform, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { AppText } from '../provided/m05/Prerequisites';
import { theme } from '../theme/theme';

export type CardProps = {
  image: ImageSourcePropType;
  title: string;
  subtitle: string;
  imageLabel?: string;
};

export default function Card({ image, title, subtitle, imageLabel }: CardProps) {
  return (
    <View style={styles.outer}>
      <View style={styles.inner}>
        <Image
          source={image}
          style={styles.image}
          resizeMode="contain"
          accessibilityLabel={imageLabel ?? title}
        />
        <View style={styles.copy}>
          <AppText style={styles.title}>{title}</AppText>
          <AppText style={styles.subtitle}>{subtitle}</AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderRadius: 16,
    backgroundColor: '#ffffff',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.18,
        shadowRadius: 6,
      },
      android: {
        elevation: 4,
      },
      default: {},
    }),
  },
  inner: {
    borderWidth: 1,
    borderColor: '#c4cbd0',
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: undefined,
    aspectRatio: 4 / 3,
    backgroundColor: '#efe8dc',
  },
  copy: {
    padding: 16,
    gap: 8,
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
  },
  subtitle: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
});