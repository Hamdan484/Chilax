import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Volume2, Settings, Fullscreen } from 'lucide-react';

export const WatchPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-950 flex items-center justify-center"
    >
      {/* Video Player Container */}
      <div className="w-full max-w-6xl aspect-video bg-black relative rounded-lg overflow-hidden shadow-2xl mx-4">
        {/* Placeholder Video Player */}
        <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-950 flex items-center justify-center relative">
          {/* Background Elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-10 w-32 h-32 bg-cyan-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl"></div>
          </div>

          {/* Player Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 text-center space-y-4"
          >
            {!isPlaying ? (
              <>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsPlaying(true)}
                  className="w-20 h-20 mx-auto bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                >
                  <svg
                    className="w-8 h-8 text-white ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </motion.button>
                <p className="text-white font-semibold">Click to Play</p>
              </>
            ) : (
              <div className="space-y-4">
                <div className="text-white text-lg font-bold">🎬 Video Playing</div>
                <p className="text-slate-300 text-sm">
                  Integrate your video player here (HLS, DASH, or custom player)
                </p>
              </div>
            )}
          </motion.div>

          {/* Player Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1 }}
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/50 to-transparent p-6"
          >
            {/* Progress Bar */}
            <div className="mb-4">
              <div className="h-1 bg-slate-700 rounded-full overflow-hidden cursor-pointer group">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 w-1/3 group-hover:h-2 transition-all"
                  layoutId="progress"
                />
              </div>
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>2:34</span>
                <span>10:00</span>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="text-white hover:text-cyan-400 transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-white hover:text-cyan-400 transition-colors"
                >
                  <Volume2 size={24} />
                </motion.button>

                <div className="w-20 h-1 bg-slate-700 rounded-full overflow-hidden cursor-pointer">
                  <motion.div
                    className="h-full bg-cyan-500 w-2/3"
                    layoutId="volume"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-white hover:text-cyan-400 transition-colors"
                >
                  <Settings size={24} />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-white hover:text-cyan-400 transition-colors"
                >
                  <Fullscreen size={24} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Back Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate(-1)}
        className="fixed top-8 left-8 z-50 bg-slate-900/80 backdrop-blur p-3 rounded-full hover:bg-slate-800 transition-colors"
      >
        <ArrowLeft size={24} className="text-white" />
      </motion.button>

      {/* Info Sidebar */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed right-8 top-20 w-72 bg-slate-900/50 backdrop-blur border border-slate-700 rounded-xl p-6 hidden lg:block"
      >
        <h3 className="text-white font-bold mb-4">Movie Info</h3>
        <div className="space-y-3 text-sm text-slate-300">
          <div>
            <p className="text-slate-400 text-xs uppercase">Quality</p>
            <p className="text-white">4K Ultra HD</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs uppercase">Audio</p>
            <p className="text-white">5.1 Surround</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs uppercase">Runtime</p>
            <p className="text-white">2h 45m</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};