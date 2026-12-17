import { useState, type ReactNode } from 'react';
import { FlatList, Modal, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from './AppButton';
import ListItem from './ListItem';
import PickerTrigger from '../provided/m07/PickerTrigger';
import { categories, type Category } from '../data/categories';
import { theme } from '../theme/theme';

export type CategoryOptionProps = { item: Category; selected: boolean; onPress: () => void };
export type AppModalPickerProps = {
  renderOption?: (props: CategoryOptionProps) => ReactNode;
  numColumns?: 1 | 2 | 3;
  value: Category | null;
  onChange: (item: Category | null) => void;
  accessibilityLabel: string;
};

export default function AppModalPicker({
  value,
  onChange,
  accessibilityLabel,
  renderOption,
  numColumns = 1,
}: AppModalPickerProps) {
  // TODO M09.2.3: use renderOption when supplied; preserve the default ListItem renderer.
  // TODO M09.2.4: pass numColumns to FlatList and remount on column-count changes using a key.
  const [visible, setVisible] = useState(false);

  function choose(item: Category | null) {
    onChange(item);
    setVisible(false);
  }

  return (
    <>
      <PickerTrigger
        selectedItem={value}
        onPress={() => setVisible(true)}
        accessibilityLabel={accessibilityLabel}
      />
      <Modal visible={visible} animationType="slide" onRequestClose={() => setVisible(false)}>
        <SafeAreaView style={styles.modal} accessibilityViewIsModal>
          <AppButton
            label="Cancel category selection"
            variant="secondary"
            onPress={() => setVisible(false)}
          />
          <FlatList<Category>
            key={`categories-${numColumns}`}
            data={categories}
            numColumns={numColumns}
            keyExtractor={(item) => item.id}
            extraData={value?.id}
            renderItem={({ item }) => {
              const optionProps: CategoryOptionProps = {
                item,
                selected: item.id === value?.id,
                onPress: () => choose(item),
              };

              return renderOption ? (
                <>{renderOption(optionProps)}</>
              ) : (
                <ListItem
                  title={optionProps.item.label}
                  icon={optionProps.item.icon}
                  selected={optionProps.selected}
                  onPress={optionProps.onPress}
                />
              );
            }}
          />
          <AppButton
            label="Clear category"
            variant="secondary"
            onPress={() => choose(null)}
          />
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
});
