export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
          About us
        </h1>
        <p className="mt-6 text-lg text-gray-600">
          We build tools that help people create amazing things. Our focus is
          on simplicity, performance, and great user experience.
        </p>
        <div className="mt-12 space-y-8">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Our mission</h2>
            <p className="mt-2 text-gray-600">
              To make web development accessible and enjoyable for everyone.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Our values</h2>
            <p className="mt-2 text-gray-600">
              Simplicity, transparency, and continuous improvement guide
              everything we do.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
