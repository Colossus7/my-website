import React from 'react'
import {abilities} from "../constants/index.js";

const FeatureCards = () => {
  return (
    <section id="features" className="mt-20 pb-32">
      <div className="w-full px-6 md:px-20">
        <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {abilities.map(({ imgPath, title, desc }) => ( // My Strength
            <div key={title} className="card-border rounded-xl p-8 flex flex-col gap-4">
              <div className="size-14 flex items-center justify-center rounded-full">
                <img src={imgPath} alt={title} />
              </div>
              <h3 className="text-white text-2xl font-semibold mt-2">{title}</h3>
              <p className="text-white-50 text-lg">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default FeatureCards
