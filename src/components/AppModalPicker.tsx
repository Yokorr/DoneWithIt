import { useState } from 'react';
import { FlatList, Modal, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from './AppButton';
import AppText from './AppText';
import ListItem from './ListItem';
import PickerTrigger from '../provided/m07/PickerTrigger';
import { categories, type Category } from '../data/categories';
import { theme } from '../theme/theme';

export type AppModalPickerProps = {
  value: Category | null;
  onChange: (item: Category | null) => void;
  accessibilityLabel: string;
};

export default function AppModalPicker({ value, onChange, accessibilityLabel }: AppModalPickerProps) {
  // TODO M07.3.1: keep modal visibility in local state; open from the supplied trigger.
  const [visible, setVisible] = useState(false);

  // TODO M07.3.3: select/clear then close; cancel/hardware back must preserve value; expose selected state.
  const handleSelect = (category: Category) => {
    onChange(category);
    setVisible(false);
  };

  const handleCancel = () => {
    setVisible(false);
  };

  const handleClear = () => {
    onChange(null);
    setVisible(false);
  };

  return (
    <View style={styles.container}>
      <PickerTrigger
        selectedItem={value}
        onPress={() => setVisible(true)}
        accessibilityLabel={accessibilityLabel}
      />

      {/* TODO M07.3.2: render native Modal, safe area and typed FlatList options with stable IDs. */}
      <Modal
        visible={visible}
        animationType="slide"
        onRequestClose={handleCancel}
      >
        <SafeAreaView style={styles.modal}>
          <AppText variant="title">{accessibilityLabel}</AppText>

          <FlatList<Category>
            data={categories}
            extraData={value}
            keyExtractor={(item) => item.id}
            style={styles.list}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <ListItem
                title={item.label}
                icon={item.icon}
                selected={item.id === value?.id}
                onPress={() => handleSelect(item)}
              />
            )}
          />

          <View style={styles.actions}>
            <AppButton
              label="Clear category"
              variant="danger"
              onPress={handleClear}
            />
            <AppButton
              label="Cancel category selection"
              variant="secondary"
              onPress={handleCancel}
            />
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.md,
  },
  modal: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  list: {
    flex: 1,
  },
  listContent: {
    gap: theme.spacing.sm,
  },
  actions: {
    gap: theme.spacing.sm,
  },
});