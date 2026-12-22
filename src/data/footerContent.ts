import { CONTACT } from './contact';
import { UI_TEXT } from './uiText';

export const FOOTER_CONTENT = {
  cs: {
    title: 'Ozvi se mi',
    description: 'Rád proberu projekt, pracovní nabídku i obyčejnou otázku.',
    direct: {
      heading: 'Přímý kontakt',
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
    description: 'Happy to talk about a project, a job offer or just a question.',
    direct: {
      heading: 'Direct contact',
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
