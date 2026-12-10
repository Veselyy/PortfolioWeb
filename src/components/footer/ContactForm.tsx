import { useEffect } from 'react';
import { Loader2Icon, MailIcon } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';

import { CONTACT_FORM } from '../../constants/contactForm';
import { useLanguage } from '../../context/useLanguage';
import { CONTACT_FORM_TEXT } from '../../data/contactFormText';
import { useContactForm } from '../../hooks/useContactForm';
import ContactField from './ContactField';

/** One toast slot for the form, so a new result replaces the previous one. */
const STATUS_TOAST_ID = 'contact-form-status';

/** Netlify contact form: four fields, the submit button and a toast with the send result. */
function ContactForm() {
  const { lang } = useLanguage();
  const text = CONTACT_FORM_TEXT[lang];
  const { values, setField, status, errorMsg, validation, canSubmit, submit } =
    useContactForm(lang);
  const emailError = values.email.trim().length > 0 && !validation.email;
  const messageError = values.message.trim().length > 0 && !validation.message;

  // The hook goes back to 'idle' as soon as a field is edited, which clears a stale result.
  useEffect(() => {
    if (status === 'success') toast.success(text.sent, { id: STATUS_TOAST_ID });
    else if (status === 'error') toast.error(errorMsg, { id: STATUS_TOAST_ID });
    else if (status === 'idle') toast.dismiss(STATUS_TOAST_ID);
  }, [status, errorMsg, text.sent]);

  return (
    <form
      name={CONTACT_FORM.netlifyFormName}
      data-netlify="true"
      className="flex w-full flex-col gap-4 md:w-1/2"
      onSubmit={submit}
    >
      <ContactField
        label={text.firstName}
        name="firstName"
        autoComplete="given-name"
        value={values.firstName}
        onChange={(value) => setField('firstName', value)}
      />
      <ContactField
        label={text.lastName}
        name="lastName"
        autoComplete="family-name"
        value={values.lastName}
        onChange={(value) => setField('lastName', value)}
      />
      <ContactField
        label={text.email}
        name="email"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={(value) => setField('email', value)}
        error={emailError}
        helperText={emailError ? text.emailError : ''}
      />
      <ContactField
        label={text.message}
        name="message"
        multiline
        value={values.message}
        onChange={(value) => setField('message', value)}
        error={messageError}
        helperText={messageError ? text.messageError : ''}
      />

      <Button
        type="submit"
        size="lg"
        variant={canSubmit ? 'default' : 'outline'}
        disabled={!canSubmit}
      >
        {status === 'sending' ? (
          <Loader2Icon className="animate-spin" aria-hidden="true" />
        ) : (
          <MailIcon aria-hidden="true" />
        )}
        {text.send}
      </Button>
    </form>
  );
}

export default ContactForm;
