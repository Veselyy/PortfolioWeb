import { SECTION_IDS } from '../constants/sections';
import { useLanguage } from '../context/useLanguage';
import { FOOTER_CONTENT } from '../data/footerContent';
import PageSection from './common/PageSection';
import ContactForm from './footer/ContactForm';
import ContactList from './footer/ContactList';

/** Contact section at the bottom of the page: direct contacts beside the message form. */
function Footer() {
  const { lang } = useLanguage();
  const content = FOOTER_CONTENT[lang];

  return (
    <PageSection id={SECTION_IDS.contact} title={content.title} component="footer">
      <p className="text-muted-foreground max-w-md self-center text-center">
        {content.description}
      </p>
      <div className="grid w-full max-w-5xl items-start gap-10 self-center md:grid-cols-2">
        <ContactList
          heading={content.direct.heading}
          text={content.direct.text}
          items={content.contactItems}
        />
        <ContactForm />
      </div>
    </PageSection>
  );
}

export default Footer;
