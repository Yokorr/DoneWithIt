import { ScrollView, StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import ListItem from '../components/ListItem';
import { theme } from '../theme/theme';

export default function AccountScreen() {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <AppText variant="title">Account preview</AppText>

      <View style={styles.group}>
        <ListItem
          title="Demo Learner"
          subtitle="learner@example.test"
          icon="person-outline"
        />
      </View>

      <View style={styles.group}>
        <ListItem
          title="My Listings"
          subtitle="Preview only"
          icon="pricetag-outline"
        />
        <View style={styles.separator} />
        <ListItem
          title="My Messages"
          subtitle="Preview only"
          icon="mail-outline"
        />
        <View style={styles.separator} />
        <ListItem
          title="Log Out"
          subtitle="Preview only"
          icon="log-out-outline"
        />
      </View>

      <AppText variant="caption">
        Static account preview only. Navigation and authentication are not connected in this screen.
      </AppText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    padding: 24,
    gap: 16,
  },
  group: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  separator: {
    height: 1,
    backgroundColor: theme.colors.border,
  },
});