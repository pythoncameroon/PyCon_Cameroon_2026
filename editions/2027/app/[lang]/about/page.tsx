import AboutHero from '../../../components/AboutHero';
import AboutSections from '../../../components/AboutSections';
import { pageMetadata } from '../../../lib/seo';
import { PageScope } from '../../../components/ui';
import '../pages.css';

export const generateMetadata = pageMetadata({
  title: 'About',
  description: 'What PyCon Cameroon is, its mission and values, the organising team, our partner communities and the code of conduct.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <PageScope name="inner">
      <AboutHero />
      <AboutSections />
    </PageScope>
  );
}
