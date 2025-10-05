import { useEffect } from "react";

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="container mx-auto px-4 font-inter sm:px-6 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[850px] space-y-4 pb-4 pt-[100px] sm:space-y-5 sm:pb-6 sm:pt-[120px] md:pb-20 md:pt-[150px] text-white">
          <header className="mb-12 text-center">
            <h1 className="text-4xl font-extrabold  md:text-5xl">
              About Us – Poememe
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Welcome to <span className="font-semibold">Poememe</span>, the
              world’s first platform dedicated to bringing poetry into the{" "}
              <span className="font-semibold">Web3 era</span>.
            </p>
          </header>

          <section className="mb-12 space-y-4">
            <p>
              We are a community of writers, artists, readers, and tech
              innovators united by one goal: to give poetry a{" "}
              <span className="font-semibold">
                permanent, valuable, and celebrated place
              </span>{" "}
              on the blockchain.
            </p>
            <p>
              For too long, poets have struggled to share and monetize their
              work fairly. Traditional publishing limits creativity, keeps
              control in the hands of middlemen, and leaves creators with only a
              fraction of the recognition and income they deserve.
            </p>
            <p className="font-semibold ">
              We believe poetry deserves better. That’s why we built Poememe.
            </p>
            <p>
              On our platform, poems become{" "}
              <span className="font-semibold">
                NFTs on the Solana blockchain
              </span>
              , preserved forever as unique digital art pieces, owned and traded
              directly by the people who love them.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-bold  md:text-3xl">
              More than NFTs: A Movement
            </h2>
            <p className="mb-4">
              Poememe is powered by{" "}
              <span className="font-semibold">Poememe Tokens (POEM)</span>, a
              digital currency that gives members access to{" "}
              <span className="font-semibold">
                exclusive benefits, rewards, and governance opportunities
              </span>
              .
            </p>
            <ul className="list-inside list-disc space-y-2 text-white">
              <li>
                Unlock early access to rare poem drops and presale invitations.
              </li>
              <li>Join exclusive creative workshops and poetry events.</li>
              <li>Vote on platform updates and future projects.</li>
            </ul>
            <p className="mt-4">
              We believe in{" "}
              <span className="font-semibold">community-driven growth</span>,
              where every poet and supporter plays a role in building the
              ecosystem.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-bold  md:text-3xl">
              Our Mission
            </h2>
            <p className="mb-4">
              Poememe exists at the intersection of{" "}
              <span className="font-semibold">
                literature, technology, and art
              </span>
              . Every poem minted is a celebration of creativity and an
              investment in the future of literary culture.
            </p>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 text-black">
              <li className="rounded-lg border border-green-200 bg-green-50 p-4">
                <strong>Empower poets</strong> to publish, protect, and monetize
                their work.
              </li>
              <li className="rounded-lg border border-green-200 bg-green-50 p-4">
                <strong>Engage readers & collectors</strong> through
                blockchain-verified NFTs.
              </li>
              <li className="rounded-lg border border-green-200 bg-green-50 p-4 sm:col-span-2">
                <strong>Build a global community</strong> where literature
                thrives in the digital age.
              </li>
            </ul>
          </section>

          <section className="rounded-xl bg-gradient-to-r from-green-500 to-green-700 p-10 text-center text-white shadow-lg">
            <h2 className="mb-4 text-3xl font-bold">
              Join the Poememe Revolution
            </h2>
            <p className="mb-6 text-lg">
              At Poememe, we believe poetry can inspire change—and with Web3,
              that change begins now. Together, we’re writing a
              <span className="font-semibold">
                new chapter for poets worldwide
              </span>
              .
            </p>
            <a
              href="#"
              className="inline-block rounded-lg bg-white px-6 py-3 font-semibold  shadow transition hover:bg-gray-100 text-black"
            >
              Be Part of Poememe
            </a>
          </section>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
