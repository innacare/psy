import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import Header from 'components/Header';
import Landing from 'components/Landing';
import Contacts from 'components/Contacts';
import MobileCta from 'components/MobileCta';
import {landingBySlug, landings} from 'config/landings';
import {OG_IMAGE, SITE_NAME, SITE_ORIGIN, withBase} from 'config/site';

type Props = {params: Promise<{slug: string}>};

export const dynamicParams = false;

export const generateStaticParams = () => landings.map(({slug}) => ({slug}));

export const generateMetadata = async ({params}: Props): Promise<Metadata> => {
  const landing = landingBySlug((await params).slug);
  if (!landing) return {};
  const url = `${SITE_ORIGIN}${withBase(`/${landing.slug}/`)}`;
  return {
    title: landing.title,
    description: landing.description,
    alternates: {canonical: url},
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title: landing.title,
      description: landing.description,
      locale: 'uk_UA',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: landing.title,
      description: landing.description,
      images: [OG_IMAGE.url],
    },
  };
};

const LandingPage = async ({params}: Props) => {
  const landing = landingBySlug((await params).slug);
  if (!landing) notFound();
  return (
    <>
      <Header />
      <Landing landing={landing} />
      <Contacts />
      <MobileCta />
    </>
  );
};

export default LandingPage;
