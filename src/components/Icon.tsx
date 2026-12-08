import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
  backgroundColor?: string;
  accessibilityLabel?: string;
};

export default function Icon({
  name,
  size = 40,
  color = '#ffffff',
  backgroundColor = '#285c70',
  accessibilityLabel,
}: IconProps) {
  const isMeaningful = Boolean(accessibilityLabel);

  return (
    <View
      accessible={isMeaningful}
      accessibilityRole={isMeaningful ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={!isMeaningful}
      importantForAccessibility={isMeaningful ? 'yes' : 'no-hide-descendants'}
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor,
        },
      ]}
    >
      <Ionicons name={name} size={size * 0.55} color={color} accessible={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});