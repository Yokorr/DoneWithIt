import { Image, StyleSheet, Text, View } from 'react-native';
import { sampleProduct } from '../../provided/product';

export default function CoreComponentsLab() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>DoneWithIt</Text>
        <Text style={styles.subtitle}>Browse available items</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={sampleProduct.image}
          style={styles.image}
          resizeMode="contain"
          accessible={true}
          accessibilityLabel="Blue reading chair"
        />
        <Text style={styles.itemTitle}>{sampleProduct.name}</Text>
        <Text style={styles.price}>
          Price: <Text style={styles.priceValue}>{sampleProduct.price}</Text>
        </Text>
        <Text style={styles.description} numberOfLines={3} ellipsizeMode="tail">
          {sampleProduct.description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    backgroundColor: '#ffffff',
  },
  header: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#e8f1fa',
    gap: 4,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
  },
  subtitle: {
    fontSize: 15,
    color: '#555555',
  },
  card: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#f7f7f7',
    gap: 10,
  },
  image: {
    width: '100%',
    height: 180,
  },
  itemTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#222222',
  },
  price: {
    fontSize: 16,
    color: '#333333',
  },
  priceValue: {
    fontWeight: 'bold',
    color: '#168b78',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: '#444444',
  },
});