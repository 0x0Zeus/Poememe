import { Link } from "react-router-dom";

const Poetry = () => {
  return (
    <div className="container mx-auto mb-[60px] mt-[60px] px-4 text-center md:mb-[90px] md:mt-[80px] lg:mb-[135px] lg:mt-[102px]">
      <h1 className="font-blackOpsOne text-2xl leading-none sm:text-3xl md:text-4xl lg:text-[50px]">
        Poetry by Arts Exch
      </h1>
      <p className="font-blackOpsOne md:pt-[30px] md:text-xl lg:pt-[50px] lg:text-2xl">
        Original works of Art
      </p>
      <div className="space-y-10 pt-[60px]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 ">
          <img
            src="/poems/16.png"
            alt="Poetry"
            className="mx-auto max-w-[400px] rounded-lg w-full"
          />
          <img
            src="/poems/10.png"
            alt="Poetry"
            className="mx-auto max-w-[400px] rounded-lg w-full"
          />
          <img
            src="/poems/13.png"
            alt="Poetry"
            className="mx-auto max-w-[400px] rounded-lg w-full"
          />
        </div>
        <button className="rounded-xl bg-black px-4 py-2 font-blackOpsOne text-white transition-transform duration-300 hover:scale-105">
          <Link to={"/poetry"}>More Poems</Link>
        </button>
      </div>
    </div>
  );
};

export default Poetry;
