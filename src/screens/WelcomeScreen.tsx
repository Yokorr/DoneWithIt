import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ImageBackground
      source={require('../../assets/images/welcome-room.png')}
      resizeMode="cover"
      style={styles.background}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingLeft: insets.left + 24,
            paddingRight: insets.right + 24,
            paddingBottom: insets.bottom + 24,
          },
        ]}
      >
        <View style={styles.brandRegion}>
          <Image
            source={require('../../assets/branding/donewithit-mark.png')}
            resizeMode="contain"
            accessibilityLabel="DoneWithIt check mark"
            style={styles.logo}
          />
          <Text style={styles.wordmark}>DoneWithIt</Text>
          <Text style={styles.tagline}>
            Good things deserve another chapter.
          </Text>
        </View>

        <View style={styles.actionsGroup}>
          <View style={[styles.actionPlaceholder, styles.loginPlaceholder]}>
            <Text style={styles.loginText}>Login - coming later</Text>
          </View>
          <View style={[styles.actionPlaceholder, styles.registerPlaceholder]}>
            <Text style={styles.registerText}>Register - coming later</Text>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#efe8dc',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingTop: 24,
    gap: 32,
  },
  brandRegion: {
    alignSelf: 'center',
    alignItems: 'center',
    width: '100%',
    maxWidth: 480,
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    gap: 10,
  },
  logo: {
    width: 72,
    height: 72,
  },
  wordmark: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111820',
  },
  tagline: {
    fontSize: 16,
    color: '#283542',
    textAlign: 'center',
  },
  actionsGroup: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    gap: 12,
  },
  actionPlaceholder: {
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginPlaceholder: {
    backgroundColor: '#a44a3f',
  },
  loginText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  registerPlaceholder: {
    backgroundColor: '#168b78',
  },
  registerText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});