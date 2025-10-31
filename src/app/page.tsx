"use client";

export default function HomePage() {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold text-purple-600 mb-4">
        Welcome to ArtMuse
      </h2>
      <p className="text-lg mb-8">
        Explore stunning pieces of digital and traditional art created by passionate artists.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <img
          src="painting.jpg"
          alt="Abstract painting"
          className="rounded-2xl shadow-md mx-auto hover:scale-105 transition-transform"
        />
        <img
          src="art.jpg"
          alt="Nature art"
          className="rounded-2xl shadow-md mx-auto hover:scale-105 transition-transform"
        />
        <img
          src="portrait.jpg"
          alt="Portrait art"
          className="rounded-2xl shadow-md mx-auto hover:scale-105 transition-transform"
        />
      </div>
    </div>
  );
}
