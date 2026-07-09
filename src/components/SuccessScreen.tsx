interface SuccessScreenProps {
  onReturnHome: () => void;
}

export default function SuccessScreen({ onReturnHome }: SuccessScreenProps) {
  return (
    <section
      id="success"
      className="min-h-[80vh] flex items-center justify-center px-4 py-20"
    >
      <div className="text-center max-w-xl mx-auto animate-scaleIn">
        {/* Animated Checkmark */}
        <div className="flex items-center justify-center mb-8">
          <div
            className="w-28 h-28 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(30,59,138,0.12), rgba(212,168,0,0.12))',
              border: '2px solid rgba(212,168,0,0.3)',
            }}
          >
            <svg
              viewBox="0 0 52 52"
              className="w-16 h-16"
              aria-hidden="true"
            >
              <circle
                cx="26"
                cy="26"
                r="25"
                fill="none"
                stroke="#d4a800"
                strokeWidth="2"
              />
              <path
                fill="none"
                stroke="#1e3b8a"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 27 l8 8 l16 -16"
                style={{
                  strokeDasharray: 100,
                  strokeDashoffset: 0,
                  animation: 'checkmark 0.6s ease 0.3s both',
                }}
              />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <h1
          className="text-4xl sm:text-5xl font-bold mb-4 animate-fadeInUp delay-100"
          style={{ color: 'var(--text-primary)' }}
        >
          Thank You!
        </h1>

        {/* Body text */}
        <p
          className="text-lg mb-2 animate-fadeInUp delay-200"
          style={{ color: 'var(--text-secondary)' }}
        >
          Your application has been successfully submitted.
        </p>
        <p
          className="text-base mb-10 animate-fadeInUp delay-300"
          style={{ color: 'var(--text-muted)' }}
        >
          Our recruitment team will review your application and contact you if you&apos;re shortlisted. This typically takes 3–5 business days.
        </p>

        {/* Decorative gold accent */}
        <div
          className="w-24 h-1 mx-auto rounded-full mb-10 animate-fadeIn delay-300"
          style={{ background: 'linear-gradient(90deg, #d4a800, #f0de70)' }}
        />

        {/* Return Home button */}
        <button
          id="return-home-btn"
          onClick={onReturnHome}
          className="btn-primary px-10 py-4 text-lg animate-fadeInUp delay-400"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18M3 12l6-6m-6 6l6 6" />
          </svg>
          Return Home
        </button>
      </div>
    </section>
  );
}
