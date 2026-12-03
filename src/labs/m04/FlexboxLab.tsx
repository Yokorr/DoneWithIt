import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function FlexboxLab() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>1. Center one square on both axes</Text>
      <View style={[styles.stage, styles.center]}><View style={styles.block}><Text>A</Text></View></View>
      <Text>2. Row: A at start, B at end</Text>
      <View style={[styles.stage, styles.row]}>
        <View style={styles.block}><Text>A</Text></View><View style={styles.block}><Text>B</Text></View>
      </View>
      <Text>3. Column: only B at the right</Text>
      <View style={[styles.stage, styles.column]}>
        <View style={styles.block}><Text>A</Text></View>
        <View style={[styles.block, styles.self]}><Text>B</Text></View>
      </View>
      <Text>4. Row: A receives 1/3, B receives 2/3 of free space</Text>
      <View style={[styles.stage, styles.share]}>
        <View style={[styles.cell, styles.one]}><Text>A</Text></View>
        <View style={[styles.cell, styles.two]}><Text>B</Text></View>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  stage: { height: 160, backgroundColor: '#efe8dc', padding: 8 },
  block: { width: 48, height: 48, backgroundColor: '#f4bd63' },
  cell: { backgroundColor: '#9ac6cf', minHeight: 48 },
  center: { justifyContent: 'center', alignItems: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  column: { flexDirection: 'column', gap: 8 },
  self: { alignSelf: 'flex-end' },
  share: { flexDirection: 'row', gap: 8 },
  one: { flex: 1 },
  two: { flex: 2 },
  });
  