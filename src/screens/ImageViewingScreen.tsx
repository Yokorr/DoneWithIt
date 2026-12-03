import { Image, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { sampleProduct } from '../provided/product';

export default function ImageViewingScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.controlsOverlay,
          {
            top: insets.top + 16,
            left: insets.left + 16,
            right: insets.right + 16,
          },
        ]}
      >
        <View style={[styles.controlBadge, styles.closeBadge]}>
          <Text style={styles.controlLabel}>Close (preview)</Text>
        </View>
        <View style={[styles.controlBadge, styles.deleteBadge]}>
          <Text style={styles.controlLabel}>Delete (preview)</Text>
        </View>
      </View>

      <View
        style={[
          styles.imageRegion,
          {
            paddingTop: insets.top + 80,
            paddingLeft: insets.left + 24,
            paddingRight: insets.right + 24,
          },
        ]}
      >
        <Image
          source={sampleProduct.image}
          resizeMode="contain"
          accessibilityLabel="Full illustration of the blue reading chair"
          style={styles.productImage}
        />
      </View>

      <View
        style={[
          styles.captionContainer,
          {
            paddingBottom: insets.bottom + 16,
            paddingLeft: insets.left + 24,
            paddingRight: insets.right + 24,
          },
        ]}
      >
        <Text style={styles.caption}>
          Visual controls only. Use Back to exercises above.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#111820',
  },
  controlsOverlay: {
    position: 'absolute',
    zIndex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  controlBadge: {
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBadge: {
    backgroundColor: '#285c70',
  },
  deleteBadge: {
    backgroundColor: '#a44a3f',
  },
  controlLabel: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  imageRegion: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  captionContainer: {
    paddingTop: 12,
    alignItems: 'center',
  },
  caption: {
    color: '#e8f1fa',
    fontSize: 15,
    textAlign: 'center',
  },
});