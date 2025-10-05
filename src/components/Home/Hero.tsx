const Hero = () => {
  return (
    <div className="main-bg relative pb-[60px] pt-[120px] text-white md:pb-[90px] lg:pb-[135px] lg:pt-[186px]">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="container relative mx-auto space-y-3 px-4 text-center md:space-y-5">
        <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl lg:text-[56px]">
          Welcome to Poememe
        </h1>
        <h2 className="text-xl font-bold leading-tight sm:text-2xl md:text-3xl lg:text-[32px]">
          Poems Live Forever on the Blockchain
        </h2>
      </div>
    </div>
  );
};

export default Hero;
