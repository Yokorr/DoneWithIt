import { Formik, type FormikConfig } from 'formik';

export type AppFormProps<Values extends object> = Pick<
  FormikConfig<Values>,
  'initialValues' | 'onSubmit' | 'validationSchema' | 'children'
>;

export default function AppForm<Values extends object>({
  initialValues,
  onSubmit,
  validationSchema,
  children,
}: AppFormProps<Values>) {
  // TODO M08.3.1: configure and render the typed Formik provider with the supplied props.
  return (
    <Formik<Values>
      initialValues={initialValues}
      onSubmit={onSubmit}
      validationSchema={validationSchema}
    >
      {children}
    </Formik>
  );
}