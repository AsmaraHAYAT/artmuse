"use client";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-purple-600 mb-4">About the Artist</h2>
      <p className="text-lg mb-6">
        Welcome to ArtMuse! I’m a passionate artist who loves capturing emotions
        through colors and creativity. My artwork blends imagination and nature
        to bring stories to life on canvas.
      </p>
      <img
        src="artist.jpg"
        alt="Artist working"
        className="rounded-2xl shadow-md mx-auto max-w-md"
      />
    </div>
  );
}
