export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t py-10"
      style={{
        borderColor: 'var(--border-color)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-xs"
              style={{ background: 'linear-gradient(135deg, #1e3b8a, #d4a800)' }}
            >
              NF
            </div>
            <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
              Noah Fearnley
            </span>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex items-center gap-6">
              {['Privacy Policy', 'Terms of Service', 'Contact'].map((label) => (
                <li key={label}>
                  <a
                    href="#"
                    className="text-sm font-medium transition-colors hover:underline"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color = '#d4a800')
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color = 'var(--text-secondary)')
                    }
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <hr className="section-divider" />

        {/* Bottom Row */}
        <p
          className="text-center text-sm"
          style={{ color: 'var(--text-muted)' }}
        >
          © {year} Noah Fearnley. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
