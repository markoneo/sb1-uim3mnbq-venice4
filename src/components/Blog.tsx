import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface BlogPost {
  id: number;
  week: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  category?: string;
  featured?: boolean;
  imageUrl: string;
  externalLink: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    week: 'Week 1',
    title: 'How to Get from Venice Airport to Trieste Cruise Port',
    excerpt: 'Learn the best options for getting from Venice Marco Polo Airport to the Trieste Cruise Port. Avoid the hassle and start your journey smoothly!',
    date: '2025-10-28',
    readTime: '6 min read',
    author: 'Venice2Trieste Transfer',
    featured: true,
    imageUrl: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=1200&h=600&fit=crop',
    externalLink: '/blog/venice-airport-trieste-transfer'
  },
  {
    id: 2,
    week: 'Week 2',
    title: 'Venice to the Dolomites \u2013 A Perfect Day Trip for Nature Lovers',
    excerpt: 'Escape the canals of Venice and take a day trip to the stunning Dolomites. Discover the breathtaking mountain scenery and charming alpine villages.',
    date: '2025-11-04',
    readTime: '6 min read',
    author: 'Venice2Trieste Transfer',
    category: 'General Italy Travel Tips',
    featured: true,
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop',
    externalLink: '/blog/venice-to-dolomites-day-trip'
  },
  {
    id: 3,
    week: 'Week 3',
    title: 'Venice Airport to Trieste Cruise Port: Best Transfer Options (2026 Guide)',
    excerpt: 'Complete guide comparing all transfer options from Venice Airport to Trieste Cruise Port. Find the fastest, most reliable way to reach your cruise ship.',
    date: '2025-11-11',
    readTime: '8 min read',
    author: 'Venice2Trieste Transfer',
    category: 'Transfer Guides',
    featured: true,
    imageUrl: '/mercedes-v-class-coastal-road.webp',
    externalLink: '/blog/venice-airport-to-trieste-cruise-port'
  }
];

const SWIPE_THRESHOLD = 30;
const SWIPE_VELOCITY = 100;

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 250 : -250, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -250 : 250, opacity: 0 }),
};

const AUTO_PLAY_INTERVAL = 3000;

const BlogCarousel = ({ posts }: { posts: BlogPost[] }) => {
  const [[currentIndex, direction], setSlide] = useState([0, 0]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isPausedRef = useRef(false);

  const goTo = useCallback((newIndex: number, dir: number) => {
    setSlide([newIndex, dir]);
  }, []);

  const goNext = useCallback(() => {
    setSlide(([prev]) => {
      const next = (prev + 1) % posts.length;
      return [next, 1];
    });
  }, [posts.length]);

  const goPrev = useCallback(() => {
    setSlide(([prev]) => {
      const next = (prev - 1 + posts.length) % posts.length;
      return [next, -1];
    });
  }, [posts.length]);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (!isPausedRef.current) goNext();
    }, AUTO_PLAY_INTERVAL);
  }, [goNext]);

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [resetTimer]);

  const handleManualNav = useCallback((index: number) => {
    const dir = index > currentIndex ? 1 : index < currentIndex ? -1 : 1;
    goTo(index, dir);
    resetTimer();
  }, [currentIndex, goTo, resetTimer]);

  const handleDragEnd = (_: any, info: { offset: { x: number }; velocity: { x: number } }) => {
    const { offset, velocity } = info;
    if (Math.abs(offset.x) > SWIPE_THRESHOLD || Math.abs(velocity.x) > SWIPE_VELOCITY) {
      if (offset.x < 0) { goNext(); resetTimer(); }
      else { goPrev(); resetTimer(); }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const post = posts[currentIndex];

  return (
    <div
      className="relative px-6 md:px-12"
      onMouseEnter={() => { isPausedRef.current = true; }}
      onMouseLeave={() => { isPausedRef.current = false; }}
    >
      <div className="overflow-hidden relative" style={{ touchAction: 'pan-y' }}>
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.3}
            dragMomentum={false}
            onDragEnd={handleDragEnd}
            className="w-full cursor-grab active:cursor-grabbing"
            style={{ touchAction: 'pan-y' }}
          >
            <article className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow mx-auto max-w-4xl select-none">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative overflow-hidden aspect-[16/10] md:aspect-auto md:min-h-[320px]">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover pointer-events-none"
                    draggable={false}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-teal-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category || 'Travel Guide'}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(post.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3 leading-tight">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <div>
                    <Link
                      to={post.externalLink}
                      onPointerDownCapture={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 bg-teal-500 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-teal-600 transition-colors"
                    >
                      Read Full Guide
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={() => { goPrev(); resetTimer(); }}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center transition-all hover:bg-gray-100 hover:shadow-xl hover:scale-110"
        aria-label="Previous article"
      >
        <ChevronLeft className="h-5 w-5 text-slate-700" />
      </button>
      <button
        onClick={() => { goNext(); resetTimer(); }}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center transition-all hover:bg-gray-100 hover:shadow-xl hover:scale-110"
        aria-label="Next article"
      >
        <ChevronRight className="h-5 w-5 text-slate-700" />
      </button>

      <div className="flex justify-center items-center gap-2.5 mt-6">
        {posts.map((_, index) => (
          <button
            key={index}
            onClick={() => handleManualNav(index)}
            aria-label={`Go to article ${index + 1}`}
            className={`rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'w-8 h-2.5 bg-teal-500'
                : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      <p className="text-center text-xs text-gray-400 mt-3 md:hidden">
        Swipe to see more articles
      </p>
    </div>
  );
};

const Blog = () => {
  return (
    <section id="blog" className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Travel Tips & Guides
          </h2>
          <p className="text-sm text-gray-600">Helpful information for your journey</p>
        </div>

        <BlogCarousel posts={blogPosts} />
      </div>
    </section>
  );
};

export default Blog;
