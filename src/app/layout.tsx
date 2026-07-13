import type { Metadata, Viewport } from 'next';
import './globals.css';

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
  title: 'Virtual Assistant Application | Apex Agency',
  description:
    "Apply to join Apex Agency as a Virtual Assistant. We're looking for organized, reliable, and motivated VAs to join our growing remote team. Apply now!",
  keywords: [
    'Virtual Assistant',
    'VA Application',
    'Remote Work',
    'Apex Agency',
    'Work From Home',
    'Remote Job',
    'VA Jobs',
  ],
  authors: [{ name: 'Apex Agency' }],
  creator: 'Apex Agency',
  openGraph: {
    type: 'website',
    title: 'Virtual Assistant Application | Apex Agency',
    description:
      'Apply to join Apex Agency as a Virtual Assistant. Organized, reliable, and motivated VAs wanted.',
    siteName: 'Apex Agency — VA Recruitment',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Virtual Assistant Application | Apex Agency',
    description: "Apply now to join Apex Agency's growing remote VA team.",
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
    >
      <head>
        {/* Dark mode init — prevents flash of wrong theme before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('apex-dark-mode');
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
