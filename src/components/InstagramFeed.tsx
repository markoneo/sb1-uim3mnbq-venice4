import { useEffect } from 'react';

const ELFSIGHT_SCRIPT_SRC = 'https://static.elfsight.com/platform/platform.js';

export default function InstagramFeed() {
  useEffect(() => {
    if (document.querySelector(`script[src="${ELFSIGHT_SCRIPT_SRC}"]`)) return;
    const script = document.createElement('script');
    script.src = ELFSIGHT_SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="elfsight-section py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="elfsight-app-6d08fa1e-3f07-419d-9376-97dc76a93845"
          data-elfsight-app-lazy
        />
      </div>
    </section>
  );
}
