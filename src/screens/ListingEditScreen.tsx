import { useState } from 'react';
import * as Yup from 'yup';
import AppText from '../components/AppText';
import AppForm from '../provided/m08/forms/AppForm';
import AppFormField from '../provided/m08/forms/AppFormField';
import SubmitButton from '../provided/m08/forms/SubmitButton';
import AppFormPicker from '../components/forms/AppFormPicker';
import LabPage from '../provided/LabPage';
import { categoryIds, emptyListing, type ListingValues } from '../provided/m08/listingContract';
import { parsePrice } from '../utils/parsePrice';

// TODO M08.4.2: create Yup listingSchema using the documented title, price, category and description rules.
const listingSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required('Enter a title.')
    .min(3, 'Use at least 3 characters.')
    .max(80, 'Use no more than 80 characters.'),
  price: Yup.string()
    .required('Enter a valid price.')
    .test(
      'valid-price',
      'Enter a valid price between 0.01 and 10000 EUR.',
      (value) => parsePrice(value ?? '') !== null,
    ),
  categoryId: Yup.string()
    .required('Choose a category.')
    .oneOf([...categoryIds], 'Choose a valid category.'),
  description: Yup.string()
    .trim()
    .max(500, 'Use no more than 500 characters.'),
});

export default function ListingEditScreen() {
  const [feedback, setFeedback] = useState('Starter: validation and local confirmation are not implemented.');

  return <LabPage>
    <AppText variant="title">Edit a mock listing</AppText>
    <AppText>Price: EUR 0.01–10000, dot decimal separator, at most two decimals. Description: optional, at most 500 characters.</AppText>
    <AppForm<ListingValues>
      initialValues={emptyListing}
      validationSchema={listingSchema}
      // TODO M08.4.3: connect validationSchema, reject invalid price and show a local confirmation.
      onSubmit={(values, helpers) => {
        const parsedPrice = parsePrice(values.price);
        if (parsedPrice === null || !Number.isFinite(parsedPrice)) {
          setFeedback('Unable to preview listing: enter a valid price between EUR 0.01 and 10000.');
          helpers.setSubmitting(false);
          return;
        }
        const title = values.title.trim();
        setFeedback(
          `Local preview ready for "${title}" (EUR ${parsedPrice.toFixed(2)}, category: ${values.categoryId}). No listing published.`,
        );
        helpers.setSubmitting(false);
      }}>
      <AppFormField name="title" accessibilityLabel="Listing title" placeholder="Vintage desk lamp" />
      {/* TODO M08.4.4: add price (decimal-pad), category and multiline description fields using the supplied components. */}
      <AppFormField
        name="price"
        accessibilityLabel="Price in euros"
        placeholder="0.00 EUR"
        keyboardType="decimal-pad"
      />
      <AppText>Category (required)</AppText>
      <AppFormPicker name="categoryId" accessibilityLabel="Listing category" />
      <AppFormField
        name="description"
        accessibilityLabel="Listing description"
        placeholder="Describe condition, dimensions, and collection details"
        multiline
      />
      <SubmitButton label="Preview listing locally" />
    </AppForm>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
  </LabPage>;
}