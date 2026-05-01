import AddressSearchMock from "./AddressSearchMock";

export default function Hero() {
  return (
    <section className="px-6 pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          Tour homes without signing
          <br className="hidden sm:block" /> your life away.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted md:text-xl">
          Enter any listing address, choose a time, and Open Haus will match you
          with a local licensed agent for a no-pressure showing.
        </p>

        <div className="mt-10">
          <AddressSearchMock />
        </div>

        <p className="mt-4 text-sm text-muted">
          No buyer-agent contract required to request a tour.
        </p>
      </div>
    </section>
  );
}
