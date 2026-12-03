import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PlatformLab() {
  const platformGuidance =
    Platform.OS === 'ios'
      ? 'Platform: ios — Use Apple Maps to confirm a public pickup spot with the seller.'
      : Platform.OS === 'android'
        ? 'Platform: android — Share a pickup location in Google Maps before collecting the chair.'
        : `Platform: ${Platform.OS} — Confirm the pickup address and time with the seller before traveling.`;

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <View style={styles.panel}>
        <Text style={styles.title}>DoneWithIt - local collection</Text>
        <Text>Contact the seller before collecting your chair.</Text>
        <Text>{platformGuidance}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#efe8dc' },
  panel: {
    padding: 24,
    gap: 16,
    backgroundColor: 'white',
    ...Platform.select({
      ios: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#c9c2b6',
      },
      android: {
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#168b78',
      },
      default: {
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#cccccc',
      },
    }),
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    fontFamily: Platform.select({
      ios: 'System',
      android: 'sans-serif',
      default: 'sans-serif',
    }),
  },
});