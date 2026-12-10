import { useEffect } from 'react';
import { ArrowRightIcon, Loader2Icon } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';

import { CONTACT_FORM } from '../../constants/contactForm';
import { useLanguage } from '../../context/useLanguage';
import { CONTACT_FORM_TEXT } from '../../data/contactFormText';
import { useContactForm } from '../../hooks/useContactForm';
import ContactField from './ContactField';

/** One toast slot for the form, so a new result replaces the previous one. */
const STATUS_TOAST_ID = 'contact-form-status';

/** Netlify contact form in a card: heading, four fields, the submit button and a toast with the result. */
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
    <div
      data-slot="contact-form-card"
      className="bg-card text-card-foreground flex flex-col gap-5 rounded-2xl border p-6 sm:p-8"
    >
      <div>
        <h3 className="m-0 mb-0.5 text-lg font-semibold">{text.heading}</h3>
        <p className="text-muted-foreground m-0 text-sm">{text.intro}</p>
      </div>

      <div
        aria-hidden="true"
        className="text-muted-foreground/60 h-4 w-full bg-[radial-gradient(circle,currentColor_0.8px,transparent_0.8px)] bg-size-[6px_100%] mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      />

      <form
        name={CONTACT_FORM.netlifyFormName}
        data-netlify="true"
        className="flex flex-col gap-4"
        onSubmit={submit}
      >
        <div className="grid gap-4 sm:grid-cols-2">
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
        </div>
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
          className="group w-fit px-8"
          variant={canSubmit ? 'default' : 'outline'}
          disabled={!canSubmit}
        >
          {text.send}
          {status === 'sending' ? (
            <Loader2Icon className="animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRightIcon
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          )}
        </Button>
      </form>
    </div>
  );
}

export default ContactForm;
