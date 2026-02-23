const Hero = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 ">
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translateX(-50%) translateY(-50%) scale(1.1)",
            width: "max(100vw, 177.78vh)",
            height: "max(100vh, 56.25vw)",
          }}
        >
          <iframe
            style={{ width: "100%", height: "100%", border: "none" }}
            src="https://www.youtube.com/embed/pqkVOxt7Tk4?autoplay=1&mute=1&loop=1&controls=0&playlist=pqkVOxt7Tk4&rel=0&playsinline=1"
            title="Luxury Resort"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        </div>
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-black/60 z-10 pointer-events-none" />
    </section>
  );
};

export default Hero;