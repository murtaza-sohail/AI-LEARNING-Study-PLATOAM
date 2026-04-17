import React, { useState } from 'react';
import axios from 'axios';
import { Search, Loader2, BookOpen, ExternalLink, GraduationCap, Globe, Lightbulb, Sparkles, Image as ImageIcon, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post('http://localhost:5000/api/search', { query });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to connect to the research engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      <div className="mesh-bg" />
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 px-6 py-4 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-600 rounded-xl">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">StudySphere</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors">How it works</a>
            <a href="#" className="hover:text-white transition-colors">Resources</a>
            <button className="px-5 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-white transition-all">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      <div className="px-6 py-12 md:py-24 max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Next-Gen Study Optimizer
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold mb-8 title-gradient text-white leading-[1.1]"
          >
            Internet-Powered <br /> AI Researcher
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Unlock deep insights across the globe. We analyze Wikipedia, Google Search, news, and letters to synthesize the ultimate study guide for any topic.
          </motion.p>

          {/* Search Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl mx-auto"
          >
            <form onSubmit={handleSearch} className="search-container relative group">
              <div className="search-aura" />
              <div className="relative glass-panel rounded-[24px] overflow-hidden flex items-center p-2">
                <div className="pl-6 text-slate-500">
                  <Search className="w-6 h-6" />
                </div>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What would you like to master today?"
                  className="w-full bg-transparent border-none outline-none py-4 px-4 text-xl text-white placeholder:text-slate-600"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 px-10 rounded-2xl transition-all shadow-xl shadow-indigo-500/25 flex items-center gap-2 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Deep Search'}
                </button>
              </div>
            </form>
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-slate-500 text-sm">
              <span>Try: </span>
              {['Quantum Physics', 'Neural Networks', 'Renaissance Art'].map(t => (
                <button 
                  key={t}
                  onClick={() => setQuery(t)}
                  className="hover:text-indigo-400 transition-colors"
                >
                  {t}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center py-20"
            >
              <div className="w-16 h-16 border-t-2 border-indigo-500 rounded-full animate-spin mb-6" />
              <p className="text-indigo-400 font-medium animate-pulse">Scanning the internet for insights...</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12"
            >
              {/* Main Content */}
              <div className="lg:col-span-8 space-y-10">
                <div className="glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-500/10 rounded-lg">
                        <Sparkles className="text-indigo-400 w-6 h-6" />
                      </div>
                      <h2 className="text-3xl font-bold text-white">Synthesized Research</h2>
                    </div>
                    <button 
                      onClick={() => navigator.clipboard.writeText(result.answer)}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-indigo-400 border border-white/10 transition-all flex items-center gap-2"
                    >
                      Copy Report
                    </button>
                  </div>
                  <div className="prose prose-invert max-w-none text-slate-300 text-lg leading-relaxed whitespace-pre-wrap selection:bg-indigo-500/30">
                    {result.answer}
                  </div>
                  {/* Scanning Effect Overlay during results */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent animate-[scan_3s_linear_infinite]" />
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-4 space-y-8">
                {/* Sources */}
                <div className="glass-panel rounded-3xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Globe className="text-indigo-400 w-5 h-5" />
                    <h3 className="text-xl font-bold text-white">Knowledge Sources</h3>
                  </div>
                  <div className="space-y-4">
                    {result.sources.map((s, i) => (
                      <a 
                        key={i} 
                        href={s.url} 
                        target="_blank" 
                        className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all group"
                      >
                        <div className="flex flex-col">
                          <span className="text-white font-medium group-hover:text-indigo-400 transition-colors">{s.title}</span>
                          <span className="text-slate-500 text-xs truncate w-48">{s.url}</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-white transition-transform group-hover:translate-x-1" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Next Steps */}
                <div className="p-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl shadow-2xl shadow-indigo-500/20">
                  <h3 className="text-white font-bold text-xl mb-4">Master this Topic</h3>
                  <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
                    Generate a personalized quiz based on these results to test your understanding.
                  </p>
                  <button className="w-full py-4 bg-white text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2">
                    <Lightbulb className="w-5 h-5" />
                    Create Quiz
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-8 bg-red-500/10 border border-red-500/20 rounded-3xl text-red-400 text-center mx-auto max-w-md"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="py-12 border-t border-white/5 text-center">
        <p className="text-slate-600 text-sm">© 2026 StudySphere AI. Harnessing the Power of Open Web.</p>
      </footer>
    </div>
  );
};

export default App;
