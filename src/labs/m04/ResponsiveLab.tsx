import { Image, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { sampleProduct } from '../../provided/product';

export default function ResponsiveLab() {
  const { width, height } = useWindowDimensions();
  const sideBySide = width >= 600 && width > height;
  const imageHeight = Math.min(280, Math.max(120, height * 0.35));

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>Window: {Math.round(width)} x {Math.round(height)} dp</Text>
      <Text>Layout: {sideBySide ? 'side by side' : 'stacked'}</Text>
      <View style={[styles.preview, sideBySide && styles.row]}>
        <Image
          source={sampleProduct.image}
          resizeMode="contain"
          accessibilityLabel="Blue reading chair"
          style={[styles.image, { height: imageHeight }, sideBySide && styles.half]}
        />
        <View style={styles.copy}>
          <Text style={styles.title}>{sampleProduct.name}</Text>
          <Text>{sampleProduct.price}</Text>
          <Text>{sampleProduct.description}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 12 },
  preview: { gap: 16 },
  image: { width: '100%' },
  copy: { gap: 8, flex: 1 },
  title: { fontSize: 22, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center' },
  half: { width: '45%' },
});