import { ArrowLeft } from 'lucide-react';

function VideoPlayer({ onBack }) {
  return (
    <div className="flex flex-col min-h-screen p-8 max-w-4xl mx-auto items-center justify-center">
      <div className="w-full flex justify-start mb-12 absolute top-8 right-8">
        <button
          onClick={onBack}
          className="group flex items-center space-x-2 text-sm uppercase tracking-widest text-white/60 hover:text-white transition-colors w-fit"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back</span>
        </button>
      </div>

      <div className="space-y-6 mb-12 text-center">
        <h2 className="text-5xl md:text-6xl font-cursive text-white">
          This Song Is for You
        </h2>
        <p className="text-center text-sm text-gray-400 max-w-md mx-auto tracking-wide">
          Listen to the melody that reminds me of our best moments together.
        </p>
      </div>

      <div className="w-full max-w-2xl mx-auto lace-frame bg-[#1a1a1a]">
        <div className="relative w-full pb-[56.25%] overflow-hidden bg-black rounded">
          {/* Using a placeholder YouTube embed */}
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/7QHgAS9hm4w?si=xk6R-oXM3_fY84h0"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default VideoPlayer;
