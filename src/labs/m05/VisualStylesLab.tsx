import { Image, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { sampleProduct } from '../../provided/product';

export default function VisualStylesLab() {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.heading}>A second chapter for good things</Text>
      <View style={styles.shadow}>
        <View style={styles.clip}>
          <Image
            source={sampleProduct.image}
            style={styles.image}
            resizeMode="contain"
            accessibilityLabel="Blue reading chair"
          />
          <View style={styles.copy}>
            <Text style={styles.title}>{sampleProduct.name}</Text>
            <Text>{sampleProduct.price}</Text>
            <Text>{sampleProduct.description}</Text>
          </View>
        </View>
      </View>
      <Text>Compare the outer margin, inner padding and the image clipping boundary.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 16 },
  heading: { fontSize: 22, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '600' },
  image: { width: '100%', height: 200, backgroundColor: '#efe8dc' },
  shadow: {
    margin: 8,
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
  clip: {
    borderWidth: 1,
    borderColor: '#c4cbd0',
    borderRadius: 16,
    overflow: 'hidden',
  },
  copy: {
    padding: 16,
    gap: 8,
  },
});