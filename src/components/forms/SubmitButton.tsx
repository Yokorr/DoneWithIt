import { useFormikContext } from 'formik';
import AppButton from '../AppButton';

export default function SubmitButton({
  label,
}: {
  label: string;
}) {
  // TODO M08.3.5: obtain handleSubmit/isSubmitting through context; adapt native onPress and block repeats.
  const { handleSubmit, isSubmitting } = useFormikContext();

  return (
    <AppButton
      label={isSubmitting ? 'Submitting...' : label}
      disabled={isSubmitting}
      onPress={() => handleSubmit()}
    />
  );
}