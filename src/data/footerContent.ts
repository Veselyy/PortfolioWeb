import { CONTACT } from './contact';
import { UI_TEXT } from './uiText';

export const FOOTER_CONTENT = {
  cs: {
    title: 'Ozvi se mi',
    description: 'Máš nápad na projekt, pracovní nabídku nebo jen otázku? Napiš mi, rád se ozvu.',
    direct: {
      heading: 'Přímý kontakt',
      text: 'Když se ti nechce vyplňovat formulář.',
    },
    contactItems: [
      {
        key: 'whatsapp',
        icon: 'whatsapp',
        text: 'WhatsApp',
        href: CONTACT.whatsapp.href,
        purpose: UI_TEXT.cs.contactPurpose.whatsapp,
        external: true,
      },
      {
        key: 'email',
        icon: 'mail',
        text: CONTACT.email.address,
        href: CONTACT.email.href,
        purpose: UI_TEXT.cs.contactPurpose.email,
      },
      {
        key: 'phone',
        icon: 'phone',
        text: CONTACT.whatsapp.phoneDisplay,
        href: `tel:${CONTACT.whatsapp.phone}`,
        purpose: UI_TEXT.cs.contactPurpose.phone,
      },
      {
        key: 'location',
        icon: 'location',
        text: 'Brno, Česko',
        href: CONTACT.location.mapsHref,
        purpose: UI_TEXT.cs.contactPurpose.location,
        external: true,
      },
    ],
  },
  en: {
    title: 'Get in touch',
    description:
      "Got a project idea, a job offer or just a question? Write to me and I'll get back to you.",
    direct: {
      heading: 'Direct contact',
      text: "If you'd rather skip the form.",
    },
    contactItems: [
      {
        key: 'whatsapp',
        icon: 'whatsapp',
        text: 'WhatsApp',
        href: CONTACT.whatsapp.href,
        purpose: UI_TEXT.en.contactPurpose.whatsapp,
        external: true,
      },
      {
        key: 'email',
        icon: 'mail',
        text: CONTACT.email.address,
        href: CONTACT.email.href,
        purpose: UI_TEXT.en.contactPurpose.email,
      },
      {
        key: 'phone',
        icon: 'phone',
        text: CONTACT.whatsapp.phoneDisplay,
        href: `tel:${CONTACT.whatsapp.phone}`,
        purpose: UI_TEXT.en.contactPurpose.phone,
      },
      {
        key: 'location',
        icon: 'location',
        text: 'Brno, Czechia',
        href: CONTACT.location.mapsHref,
        purpose: UI_TEXT.en.contactPurpose.location,
        external: true,
      },
    ],
  },
} as const;
