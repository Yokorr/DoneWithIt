import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import AppButton from '../../components/AppButton';
import AppText from '../../components/AppText';
import ListItem from '../../components/ListItem';
import { messages, type Message } from '../../data/marketplace';

export default function FlatListLab() {
  const [showEmpty, setShowEmpty] = useState(false);
  const data = showEmpty ? [] : messages;

  return (
    <View style={styles.screen}>
      <AppButton
        label={showEmpty ? 'Show messages' : 'Show empty sample'}
        variant="secondary"
        onPress={() => setShowEmpty(current => !current)}
      />
      <FlatList<Message>
        data={data}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ListItem
            title={item.title}
            subtitle={item.subtitle}
            image={item.image}
          />
        )}
        contentContainerStyle={styles.content}
        ListEmptyComponent={<AppText>No messages in this sample.</AppText>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 16 },
  content: { gap: 8, flexGrow: 1 },
});