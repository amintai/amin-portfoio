import React from "react";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

// Both must keep the same identity between renders, so they live outside the component.
const init = async (engine) => {
  await loadSlim(engine);
};

const options = {
  fullScreen: false,
  detectRetina: true,
  particles: {
    number: {
      value: 160,
      density: { enable: true, width: 1500, height: 1000 },
    },
    paint: { fill: { enable: true, color: { value: "#ffffff" } } },
    move: { enable: true, direction: "right", speed: 0.05 },
    size: { value: 1 },
    opacity: {
      value: { min: 0.05, max: 1 },
      animation: { enable: true, speed: 1 },
    },
  },
  interactivity: {
    events: { onClick: { enable: true, mode: "push" } },
    modes: { push: { quantity: 1 } },
  },
};

function Particle() {
  return (
    <ParticlesProvider init={init}>
      <Particles id="tsparticles" options={options} />
    </ParticlesProvider>
  );
}

export default Particle;
