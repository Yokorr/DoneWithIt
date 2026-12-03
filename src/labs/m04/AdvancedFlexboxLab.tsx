import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { sampleProduct } from '../../provided/product';

const categories = ['Chairs', 'Lighting', 'Books', 'Kitchen', 'Clothing', 'Games'];

export default function AdvancedFlexboxLab() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>1. Wrap category chips into multiple rows</Text>
      <View style={[styles.stage, styles.wrap]}>
        {categories.map(category => <View key={category} style={styles.chip}><Text>{category}</Text></View>)}
      </View>
      <Text>2. Text yields space to a fixed image</Text>
      <View style={styles.productRow}>
        <Image source={sampleProduct.image} style={styles.thumbnail} resizeMode="contain"
          accessibilityLabel="Blue reading chair" />
        <View style={styles.copy}><Text>{sampleProduct.name}</Text><Text>{sampleProduct.description}</Text></View>
      </View>
      <Text>3. Basis, grow and shrink: compare narrow and wide windows</Text>
      <View style={styles.growthRow}>
        <View style={[styles.growthItem, styles.first]}><Text>A</Text></View>
        <View style={[styles.growthItem, styles.second]}><Text>B</Text></View>
      </View>
      <Text>4. Two or more lines distributed across a 280 dp stage</Text>
      <View style={[styles.stage, styles.lines]}>
        {categories.map(category => <View key={category} style={styles.lineItem}><Text>{category}</Text></View>)}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  stage: { backgroundColor: '#efe8dc', padding: 8 },
  chip: { padding: 8, backgroundColor: '#9ac6cf' },
  productRow: { flexDirection: 'row', gap: 12 },
  thumbnail: { width: 80, height: 80 },
  growthRow: { flexDirection: 'row', gap: 8 },
  growthItem: { backgroundColor: '#f4bd63', minHeight: 48 },
  lineItem: { width: '40%', height: 40, backgroundColor: '#9ac6cf' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  copy: { flexBasis: 0, flexGrow: 1, flexShrink: 1 },
  first: { flexBasis: 160, flexGrow: 1, flexShrink: 1 },
  second: { flexBasis: 160, flexGrow: 2, flexShrink: 1 },
  lines: { height: 280, flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignContent: 'space-between' },
});