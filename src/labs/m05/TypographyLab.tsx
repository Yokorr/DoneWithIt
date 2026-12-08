import { ScrollView, StyleSheet } from 'react-native';
import AppText from '../../components/AppText';

export default function TypographyLab() {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <AppText variant="title">DoneWithIt</AppText>
      <AppText variant="body">
        Good things deserve another chapter. This body copy must remain readable when system text is enlarged.
      </AppText>
      <AppText variant="caption">Local collection only</AppText>
      <AppText variant="caption" style={styles.override} testID="typography-override">
        Consumer override
      </AppText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 24, gap: 16 },
  override: { color: '#70410d', fontWeight: '700' },
});