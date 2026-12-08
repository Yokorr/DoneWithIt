import { useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import ReanimatedSwipeable, {
  type SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';
import AppButton from '../../components/AppButton';
import AppText from '../../components/AppText';
import ListItem from '../../components/ListItem';
import { messages, type Message } from '../../data/marketplace';

type MessageRowProps = {
  item: Message;
  selected: boolean;
  onSelect: () => void;
  onMarkRead: () => void;
};

function MessageRow({ item, selected, onSelect, onMarkRead }: MessageRowProps) {
  const swipeRef = useRef<SwipeableMethods>(null);
  const [actionOpen, setActionOpen] = useState(false);

  function handleMarkRead() {
    onMarkRead();
    swipeRef.current?.close();
  }

  return (
    <View style={styles.rowGroup}>
      <ReanimatedSwipeable
        ref={swipeRef}
        overshootRight={false}
        rightThreshold={40}
        onSwipeableOpen={() => setActionOpen(true)}
        onSwipeableClose={() => setActionOpen(false)}
        renderRightActions={() => (
          <View
            style={styles.rightAction}
            accessibilityElementsHidden={!actionOpen}
            importantForAccessibility={actionOpen ? 'yes' : 'no-hide-descendants'}
          >
            {actionOpen ? <AppButton label="Mark read" onPress={handleMarkRead} /> : null}
          </View>
        )}
      >
        <ListItem
          title={item.title}
          subtitle={item.subtitle}
          image={item.image}
          selected={selected}
          onPress={onSelect}
        />
      </ReanimatedSwipeable>
      <AppButton
        label={'Mark read: ' + item.title}
        variant="secondary"
        onPress={handleMarkRead}
      />
    </View>
  );
}

export default function InteractiveListLab() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('No message marked read.');

  function selectMessage(id: string) {
    setSelectedId(id);
  }

  function markRead(id: string) {
    setFeedback(`Marked ${id} as read locally.`);
  }

  return (
    <View style={styles.screen}>
      <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
      <FlatList<Message>
        data={messages}
        extraData={selectedId}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <MessageRow
            item={item}
            selected={item.id === selectedId}
            onSelect={() => selectMessage(item.id)}
            onMarkRead={() => markRead(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 },
  rowGroup: { gap: 8 },
  rightAction: {
    width: 112,
    justifyContent: 'center',
    paddingLeft: 8,
  },
  separator: { height: 8 },
});