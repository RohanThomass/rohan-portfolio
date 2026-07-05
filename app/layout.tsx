import type { Metadata } from 'next';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './globals.css';

const SITE_URL = 'https://rohanbattepati.dev';
const NAME = 'Rohan Battepati';
const TITLE = `${NAME} | Data Scientist & ML Engineer`;
const DESCRIPTION =
  'Portfolio of Rohan Battepati, a Data Scientist and Machine Learning engineer specializing in Python, predictive modeling, and end-to-end ML pipelines from EDA to deployment.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    'Rohan Battepati',
    'Data Scientist',
    'Machine Learning Engineer',
    'Python Developer',
    'Data Science Portfolio',
    'Machine Learning Projects',
    'Predictive Modeling',
  ],
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: `${NAME} Portfolio`,
    images: [{ url: '/images/profile.jpg', width: 1200, height: 1200, alt: NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/profile.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: NAME,
  url: SITE_URL,
  jobTitle: 'Data Scientist',
  sameAs: [
    'https://github.com/RohanThomass',
    'https://www.linkedin.com/in/rohan-battepati/',
    'https://www.hackerrank.com/profile/rohanbattepati20',
  ],
  knowsAbout: [
    'Python',
    'Machine Learning',
    'Data Science',
    'Predictive Modeling',
    'Flask',
    'SQL',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
