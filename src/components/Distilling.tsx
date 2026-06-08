'use client';
import { featureLists, goodLists } from '@/constants/constants';

// Animation is owned by HorizontalSection — this component is pure layout.
const Distilling = () => {
  return (
    <div id="art">
      <div className="container mx-auto h-full pt-20">
        {/* Rendered first so it sits below all text in the paint order */}
        <div className="cocktail-img">
          <img
            id="distillery-img"
            src="/images/under-img.jpg"
            alt="distillery"
            className="abs-center size-full object-cover"
          />
        </div>

        <h2 className="will-fade">DISTILLERY</h2>

        <div className="content">
          <ul className="space-y-4 will-fade relative z-10 md:max-w-[190px]">
            {goodLists.map((feature, index) => (
              <li key={index} className="flex items-center gap-2">
                <img src="/images/check.png" alt="check" />
                <p>{feature}</p>
              </li>
            ))}
          </ul>

          <ul className="space-y-4 will-fade relative z-10 md:max-w-[190px]">
            {featureLists.map((feature, index) => (
              <li key={index} className="flex items-center justify-start gap-2">
                <img src="/images/check.png" alt="check" />
                <p className="md:w-fit w-60">{feature}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="masked-container">
          <h2 className="will-fade">Aged to Perfection</h2>
          <div id="masked-content">
            <h3>Aged in Oak. Refined by Time.</h3>
            <p>Every barrel tells a story. Every sip is the ending worth waiting for.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Distilling;
