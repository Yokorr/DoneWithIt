import { useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import AppText from '../../components/AppText';
import AppTextInput from '../../components/AppTextInput';
import AppButton from '../../components/AppButton';
import ErrorText from '../../provided/m08/ErrorText';
import LabPage from '../../provided/LabPage';

export type LoginValues = { email: string; password: string };

const initialValues: LoginValues = {
  email: '',
  password: '',
};

// TODO M08.2.1: build a Yup schema: required valid email; required password with minimum eight characters.
const loginSchema = Yup.object({
  email: Yup.string()
    .trim()
    .required('Email is required.')
    .email('Enter a valid email address.'),
  password: Yup.string()
    .required('Password is required.')
    .min(8, 'Use at least eight characters.'),
});

export default function ValidationLab() {
  const [feedback, setFeedback] = useState('Mock values only. No authentication or network request.');
  return <LabPage>
    <AppText variant="title">Local login form</AppText>
    <Formik<LoginValues>
      initialValues={initialValues}
      validationSchema={loginSchema} /* TODO M08.2.2: connect validationSchema. */
      onSubmit={(values, helpers) => {
        setFeedback('Local login submitted for ' + (values.email || 'a demo email') + '. No authentication performed.');
        void helpers.setFieldValue('password', '', false);
        helpers.setSubmitting(false);
      }}>
      {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting }) => <>
        <AppTextInput accessibilityLabel="Email" placeholder="Email" icon="mail-outline"
          value={values.email} onChangeText={handleChange('email')} onBlur={handleBlur('email')}
          keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
        {/* TODO M08.2.3: show email error only when touched using supplied ErrorText. */}
        <ErrorText visible={Boolean(touched.email)} error={errors.email} />
        <AppTextInput accessibilityLabel="Password" placeholder="Mock password" icon="lock-closed-outline"
          value={values.password} onChangeText={handleChange('password')} onBlur={handleBlur('password')}
          secureTextEntry autoCapitalize="none" autoCorrect={false} />
        {/* TODO M08.2.4: show password error only when touched using supplied ErrorText. */}
        <ErrorText visible={Boolean(touched.password)} error={errors.password} />
        <AppButton label="Submit local login" disabled={isSubmitting} onPress={() => handleSubmit()} />
      </>}
    </Formik>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
  </LabPage>;
}