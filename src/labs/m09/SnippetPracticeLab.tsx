import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import AppText from '../../components/AppText';
import LabPage from '../../provided/LabPage';
import { theme } from '../../theme/theme';

type PracticeCardProps = {
  label: string;
  onPress: () => void;
};

function PracticeCard({ label, onPress }: PracticeCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <AppText style={styles.cardLabel}>{label}</AppText>
      <AppText style={styles.cardHint}>Tap to trigger callback</AppText>
    </Pressable>
  );
}

export default function SnippetPracticeLab() {
  // TODO M09.3.4: expand the three snippets into separate new empty TSX files, compare and consolidate imports here.
  // TODO M09.3.5: demonstrate typed props callback and controlled title feedback on this screen.
  const [title, setTitle] = useState<string>('');
  const [pressCount, setPressCount] = useState<number>(0);
  const [lastPressedLabel, setLastPressedLabel] = useState<string | null>(null);

  const cardLabel = title.trim() || 'Sample practice item';

  function handleCardPress() {
    setPressCount((count) => count + 1);
    setLastPressedLabel(cardLabel);
  }

  return (
    <LabPage>
      <AppText variant="title">Snippet practice</AppText>
      <AppText style={styles.description}>
        Edit the controlled title below, then tap the card to confirm the typed callback runs only on press.
      </AppText>

      <View style={styles.fieldGroup}>
        <AppText style={styles.label}>Card title</AppText>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Enter a card title"
          placeholderTextColor={theme.colors.muted}
          accessibilityLabel="Card title"
          style={styles.input}
        />
        <AppText style={styles.feedback}>
          Live title: {title.trim() || 'Empty'}
        </AppText>
      </View>

      <PracticeCard label={cardLabel} onPress={handleCardPress} />

      <View style={styles.statusBox}>
        <AppText style={styles.statusTitle}>Callback feedback</AppText>
        <AppText style={styles.feedback}>
          {lastPressedLabel
            ? `Pressed "${lastPressedLabel}" (${pressCount} ${pressCount === 1 ? 'time' : 'times'}).`
            : 'No press recorded yet (0 times).'}
        </AppText>
      </View>
    </LabPage>
  );
}

const styles = StyleSheet.create({
  description: {
    color: theme.colors.muted,
  },
  fieldGroup: {
    gap: theme.spacing.xs,
  },
  label: {
    fontWeight: '600',
  },
  input: {
    minHeight: 48,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: theme.colors.muted,
    borderRadius: 8,
    backgroundColor: theme.colors.surface,
    fontSize: 16,
  },
  feedback: {
    color: theme.colors.muted,
    fontSize: 14,
  },
  card: {
    minHeight: 56,
    padding: theme.spacing.md,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
    gap: theme.spacing.xs,
  },
  pressed: {
    opacity: 0.65,
    backgroundColor: theme.colors.selected,
  },
  cardLabel: {
    fontWeight: '600',
  },
  cardHint: {
    fontSize: 13,
    color: theme.colors.muted,
  },
  statusBox: {
    padding: theme.spacing.md,
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.muted,
    gap: theme.spacing.xs,
  },
  statusTitle: {
    fontWeight: '600',
  },
});
