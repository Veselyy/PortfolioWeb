import { MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon, type LucideIcon } from 'lucide-react';

import { EXTERNAL_LINK_PROPS } from '../../constants/links';
import { useLanguage } from '../../context/useLanguage';
import { UI_TEXT } from '../../data/uiText';

const iconByKey = {
  mail: MailIcon,
  whatsapp: MessageCircleIcon,
  phone: PhoneIcon,
  location: MapPinIcon,
} as const;

type ContactItem = {
  key: string;
  icon: keyof typeof iconByKey;
  text: string;
  href: string;
  /** Screen-reader-only suffix describing what the link does, e.g. `(zavolat)`. */
  purpose: string;
  /**
   * Only for links leading to another website. `mailto:`/`tel:` hand off to a local app and
   * have no page to show, so opening them in a new tab just strands an empty one.
   */
  external?: boolean;
};

type ContactListProps = {
  heading: string;
  text: string;
  items: readonly ContactItem[];
};

function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="bg-muted group-hover:border-ring flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors">
      <Icon aria-hidden="true" className="group-hover:text-foreground size-4 transition-colors" />
    </span>
  );
}

/** Heading, a short line and the WhatsApp / e-mail / phone / Google Maps links. */
function ContactList({ heading, text, items }: ContactListProps) {
  const { lang } = useLanguage();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h3 className="m-0 text-xl font-semibold">{heading}</h3>
        <p className="text-muted-foreground m-0 max-w-xs text-sm leading-relaxed">{text}</p>
      </div>
      <ul className="m-0 flex list-none flex-col gap-3 p-0">
        {items.map((item) => (
          <li key={item.key}>
            <a
              href={item.href}
              className="group text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 flex w-fit items-center gap-3 rounded-lg text-sm no-underline transition-colors outline-none focus-visible:ring-[3px]"
              {...(item.external ? EXTERNAL_LINK_PROPS : {})}
            >
              <IconTile icon={iconByKey[item.icon]} />
              {item.text}
              <span className="sr-only">{item.purpose}</span>
              {item.external && <span className="sr-only">{UI_TEXT[lang].newTab}</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ContactList;
