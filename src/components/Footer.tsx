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
      <div className="grid w-full items-start gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col gap-8">
          <p className="text-muted-foreground m-0 max-w-md text-pretty">{content.description}</p>
          <ContactList heading={content.direct.heading} items={content.contactItems} />
        </div>
        <ContactForm />
      </div>
    </PageSection>
  );
}

export default Footer;
