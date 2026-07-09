import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

// ─── Fonts (self-hosted via next/font/google — no external requests) ─────────

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

// ─── Viewport (mobile-first) ─────────────────────────────────────────────────

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#060d1f' },
  ],
};

// ─── SEO Metadata ─────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Virtual Assistant Application | Noah Fearnley',
  description:
    "Apply to join Noah Fearnley as a Virtual Assistant. We're looking for organized, reliable, and motivated VAs to join our growing remote team. Apply now!",
  keywords: [
    'Virtual Assistant',
    'VA Application',
    'Remote Work',
    'Noah Fearnley',
    'Work From Home',
    'Remote Job',
    'VA Jobs',
  ],
  authors: [{ name: 'Noah Fearnley' }],
  creator: 'Noah Fearnley',
  openGraph: {
    type: 'website',
    title: 'Virtual Assistant Application | Noah Fearnley',
    description:
      'Apply to join Noah Fearnley as a Virtual Assistant. Organized, reliable, and motivated VAs wanted.',
    siteName: 'Noah Fearnley — VA Recruitment',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Virtual Assistant Application | Noah Fearnley',
    description: "Apply now to join Noah Fearnley's growing remote VA team.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ─── Root Layout ──────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${poppins.variable}`}
    >
      <head>
        {/* Dark mode init — prevents flash of wrong theme before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('nf-dark-mode');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var isDark = saved !== null ? saved === 'true' : prefersDark;
                  if (isDark) document.documentElement.classList.add('dark');
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
