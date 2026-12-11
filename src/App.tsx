import { lazy, Suspense } from 'react';
import { Box, Container } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeModeProvider } from './context/ThemeModeProvider';
import { LanguageProvider } from './context/LanguageProvider';
import SkipLink from './components/SkipLink';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Projects from './components/Projects';
import { Separator } from './components/ui/separator';
import { SECTION_IDS } from './constants/sections';
import { LAYOUT } from './theme/tokens';

// Both render markdown, so eager imports would pull mui-markdown (~89 kB) into the initial
// bundle for content that starts below the fold. Loading them separately keeps that weight
// off the critical path.
const AboutMe = lazy(() => import('./components/AboutMe'));
const WorkApproach = lazy(() => import('./components/WorkApproach'));
// Same reasoning for the contact form's inputs — they sit at the very bottom of the page.
const Footer = lazy(() => import('./components/Footer'));
// Toasts only show after the contact form is sent, so sonner stays out of the initial bundle too.
const Toaster = lazy(() => import('./components/ui/sonner').then((m) => ({ default: m.Toaster })));

const styles = {
  container: {
    width: LAYOUT.containerWidth,
    maxWidth: LAYOUT.containerMaxWidth,
    marginInline: 'auto',
    paddingBottom: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.sectionGap,
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.sectionGap,
  },
  navbar: {
    width: { xs: '100vw', md: 'auto' },
    marginInline: { xs: 'calc(50% - 50vw)', md: 0 },
    paddingTop: { xs: 0, md: '10px' },
  },
} as const;

// The width needs the same data-attribute variant as Separator's own `w-full` to override it.
const SECTION_SEPARATOR_CLASS = 'mx-auto data-[orientation=horizontal]:w-2/5';

function App() {
  return (
    <LanguageProvider>
      <ThemeModeProvider>
        <CssBaseline enableColorScheme />
        <SkipLink />
        <Container maxWidth={false} sx={styles.container} disableGutters>
          <Box sx={styles.navbar}>
            <Navbar />
          </Box>
          <Header />
          <Separator className={SECTION_SEPARATOR_CLASS} />
          <Box component="main" id={SECTION_IDS.main} sx={styles.main}>
            <Suspense
              fallback={<Box component="section" id={SECTION_IDS.about} aria-hidden="true" />}
            >
              <AboutMe />
            </Suspense>
            <Separator className={SECTION_SEPARATOR_CLASS} />
            <Projects />
            <Separator className={SECTION_SEPARATOR_CLASS} />
            <Suspense fallback={null}>
              <WorkApproach />
            </Suspense>
          </Box>
          <Separator className={SECTION_SEPARATOR_CLASS} />
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </Container>
        <Suspense fallback={null}>
          <Toaster />
        </Suspense>
      </ThemeModeProvider>
    </LanguageProvider>
  );
}

export default App;
