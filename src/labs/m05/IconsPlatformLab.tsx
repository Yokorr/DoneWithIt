import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import Icon from '../../components/Icon';

export default function IconsPlatformLab() {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text>Platform: {Platform.OS}</Text>
      <View style={styles.panel}>
        <View style={styles.row}>
          <Icon name="pricetag-outline" />
          <Text>Local marketplace</Text>
        </View>
        <View style={styles.row}>
          <Icon name="mail-outline" size={48} color="#ffffff" backgroundColor="#70410d" />
          <Text>Messages preview</Text>
        </View>
        <Icon name="checkmark-circle" accessibilityLabel="Local collection available" />
      </View>
      <Text>Icons with adjacent text are decorative. The standalone status needs a label.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 24, gap: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  panel: {
    gap: 16,
    backgroundColor: '#ffffff',
    ...Platform.select({
      ios: { padding: 20, borderRadius: 16 },
      android: { padding: 16, borderRadius: 8 },
      default: { padding: 16, borderRadius: 8 },
    }),
  },
});