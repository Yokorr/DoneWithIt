import { StyleSheet } from 'react-native';
import AppText from '../AppText';
import { theme } from '../../theme/theme';

export type ErrorMessageProps = {
  error?: string;
  visible?: boolean;
};

export default function ErrorMessage({
  error,
  visible = false,
}: ErrorMessageProps) {
  // TODO M08.3.2: render readable prefixed AppText only when visible and error is present.
  if (!visible || !error) {
    return null;
  }

  return (
    <AppText accessibilityLiveRegion="polite" style={styles.error}>
      Error: {error}
    </AppText>
  );
}

const styles = StyleSheet.create({
  error: {
    color: theme.colors.danger,
  },
});