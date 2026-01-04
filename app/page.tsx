export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-neutral-950 text-white">
      
      {/* Ambient Background */}
      <div className="ambient-wrapper">
        <span className="ambient orb-1" />
        <span className="ambient orb-2" />
        <span className="ambient orb-3" />
      </div>

      {/* Content */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="hero-title">
          Apex By Akash
        </h1>

        <p className="hero-subtitle">
          Premium Virtual Assistant Services for Founders & Creators
        </p>

        {/* Services */}
        <div className="services">
          <span>Admin Support</span>
          <span>Lead Generation</span>
          <span>Social Media</span>
          <span>Automation</span>
        </div>
      </section>
    </main>
  );
}



