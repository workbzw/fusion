'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import ArticleCard from '@/components/ArticleCard';
import Newsletter from '@/components/Newsletter';
import FilterTags from '@/components/FilterTags';
import ExploreSection from '@/components/ExploreSection';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [heroVisible, setHeroVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setHeroVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const categories = [
    'all categories',
    'announcements',
    'engineering',
    'company building',
    'policy & regulation',
    'research',
    'tech trends',
  ];

  const featuredArticles = [
    {
      date: '01.15.26',
      author: 'Editorial Team',
      title: 'Privacy trends for 2026',
      description:
        'Why privacy matters, where it applies, and how -- on moats and messaging to data and security testing.',
      tags: ['tech trends', 'privacy'],
      href: '/articles/privacy-trends-2026',
    },
    {
      date: '12.29.25',
      author: 'John Smith',
      title: 'Performing under pressure: Lessons from elite athletes',
      description:
        'How do you achieve peak performance while avoiding burnout? Insights from industry leaders on what it takes.',
      tags: ['company building', 'new year\'s resolutions'],
      href: '/articles/performing-under-pressure',
    },
  ];

  const latestArticles = [
    {
      date: '01.10.26',
      author: 'Tech Team',
      title: 'Building Scalable Web Applications with Next.js',
      description:
        'Learn how to build high-performance web applications using modern frameworks and best practices.',
      tags: ['engineering', 'Next.js'],
      href: '/articles/building-scalable-apps',
    },
    {
      date: '01.08.26',
      author: 'Research Team',
      title: 'The Future of Property Technology',
      description:
        'Exploring emerging trends in property technology and how they will shape the industry.',
      tags: ['research', 'PropTech'],
      href: '/articles/future-of-proptech',
    },
    {
      date: '01.05.26',
      title: 'Optimizing Database Queries for Performance',
      description:
        'Deep dive into database optimization techniques for better application performance.',
      tags: ['engineering', 'database'],
      href: '/articles/optimizing-database',
    },
    {
      date: '01.03.26',
      title: 'Market Analysis: Q4 2025',
      description:
        'A comprehensive review of market trends and performance in the final quarter of 2025.',
      tags: ['research', 'market analysis'],
      href: '/articles/market-analysis-q4',
    },
    {
      date: '12.28.25',
      title: 'Implementing Real-time Features',
      description:
        'A guide to adding real-time capabilities to your web applications.',
      tags: ['engineering', 'real-time'],
      href: '/articles/real-time-features',
    },
  ];

  const exploreItems = [
    { title: 'Engineering', href: '/content/engineering', description: 'Technical deep dives and tutorials' },
    { title: 'Research', href: '/content/research', description: 'Industry insights and analysis' },
    { title: 'Podcast', href: '/content/podcast', description: 'Conversations with leaders' },
    { title: 'Policy', href: '/content/policy', description: 'Regulatory updates and guides' },
  ];

  const filteredArticles =
    selectedCategory === 'all' || selectedCategory === 'all categories'
      ? latestArticles
      : latestArticles.filter((article) =>
          article.tags?.some((tag) =>
            tag.toLowerCase().includes(selectedCategory.toLowerCase())
          )
        );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0a0a0a]">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative flex min-h-screen items-center justify-center px-6 pt-20">
          {/* 背景装饰 */}
          <div className="absolute inset-0 grid-bg" />
          
          {/* 动态光晕 */}
          <div
            className="glow-spot absolute h-[500px] w-[500px] bg-gradient-to-r from-indigo-600 to-violet-600"
            style={{
              left: `${mousePosition.x - 15}%`,
              top: `${mousePosition.y - 15}%`,
              transition: 'left 0.6s ease-out, top 0.6s ease-out',
            }}
          />
          <div
            className="glow-spot absolute h-[350px] w-[350px] bg-gradient-to-r from-violet-500 to-purple-500"
            style={{
              right: `${100 - mousePosition.x - 10}%`,
              bottom: `${100 - mousePosition.y - 10}%`,
              transition: 'right 0.8s ease-out, bottom 0.8s ease-out',
            }}
          />
          
          {/* 装饰图形 */}
          <div className="absolute left-10 top-1/4 h-16 w-16 animate-float rounded-full border border-indigo-500/20" />
          <div className="absolute right-20 top-1/3 h-10 w-10 animate-float rounded-lg border border-violet-500/20" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-1/4 left-1/4 h-12 w-12 animate-float rounded-full border border-purple-500/20" style={{ animationDelay: '2s' }} />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <h1
              className={`hero-title mb-8 text-white ${
                heroVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
            >
              we build the{' '}
              <span className="gradient-text">future</span>
              {' '}of property technology
            </h1>
            <p
              className={`mx-auto max-w-2xl text-lg text-zinc-400 md:text-xl ${
                heroVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: '0.2s' }}
            >
              Fusion Property is a technology company that invests in and builds
              innovative solutions for the real estate industry
            </p>
            
            {/* CTA 按钮 */}
            <div
              className={`mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row ${
                heroVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: '0.4s' }}
            >
              <Link href="/portfolio" className="btn-primary flex items-center gap-2">
                Explore Portfolio
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/about" className="btn-outline">
                Learn More
              </Link>
            </div>
          </div>

          {/* 滚动指示器 */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs text-zinc-500">scroll</span>
              <div className="flex h-10 w-6 items-start justify-center rounded-full border border-zinc-700 p-1">
                <div className="h-2 w-1 animate-pulse rounded-full bg-gradient-to-b from-indigo-500 to-violet-500" />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="relative border-t border-zinc-800 px-6 py-24">
          {/* 背景装饰 */}
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-indigo-600/5 blur-3xl" />
          
          <div className="relative mx-auto max-w-7xl">
            <h2 className="section-title mb-4 text-white">
              <span className="gradient-text">Featured</span>
            </h2>
            <p className="mb-12 max-w-xl text-zinc-400">
              Discover our latest insights and industry-leading research
            </p>
            <div className="grid gap-8 md:grid-cols-2">
              {featuredArticles.map((article, index) => (
                <ArticleCard
                  key={article.title}
                  {...article}
                  featured
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="relative border-t border-zinc-800 px-6 py-20">
          <div className="absolute inset-0 dots-bg opacity-30" />
          <div className="relative mx-auto max-w-3xl">
            <Newsletter />
          </div>
        </section>

        {/* Explore Section */}
        <section className="relative border-t border-zinc-800 px-6 py-24">
          {/* 背景装饰 */}
          <div className="absolute left-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-violet-600/5 blur-3xl" />
          
          <div className="relative mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className="section-title mb-4 text-white">
                Explore <span className="gradient-text">Content</span>
              </h2>
              <p className="mx-auto max-w-xl text-zinc-400">
                Deep dive into our collection of engineering guides, research papers, and insights
              </p>
            </div>
            <ExploreSection items={exploreItems} />
          </div>
        </section>

        {/* Latest Section */}
        <section className="relative border-t border-zinc-800 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <h2 className="section-title text-white">
                  <span className="gradient-text">Latest</span>
                </h2>
                <p className="mt-4 max-w-xl text-zinc-400">
                  Stay updated with our most recent articles and announcements
                </p>
              </div>
            </div>

            <div className="grid gap-12 lg:grid-cols-4">
              {/* Filters Sidebar */}
              <aside className="lg:col-span-1">
                <div className="sticky top-24">
                  <FilterTags
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                  />

                  {/* Tags */}
                  <div className="mt-8">
                    <h4 className="mb-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Popular Tags
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {['AI', 'PropTech', 'Real Estate', 'Innovation', 'Web3'].map((tag) => (
                        <button
                          key={tag}
                          className="tag-hover relative z-10 rounded-md bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-400"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>

              {/* Articles List */}
              <div className="lg:col-span-3">
                <div className="space-y-0">
                  {filteredArticles.map((article, index) => (
                    <ArticleCard key={article.title} {...article} index={index} />
                  ))}
                </div>

                {filteredArticles.length > 0 && (
                  <div className="mt-12 text-center">
                    <button className="btn-outline group inline-flex items-center gap-2">
                      load more
                      <svg
                        className="h-4 w-4 transition-transform group-hover:translate-y-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                      </svg>
                    </button>
                  </div>
                )}

                {filteredArticles.length === 0 && (
                  <div className="py-12 text-center text-zinc-500">
                    No posts found for this category.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-zinc-800 bg-zinc-900/50">
        {/* 背景装饰 */}
        <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-indigo-600/5 blur-3xl" />
        
        <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            {/* Logo */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold text-white">
                <span className="gradient-text text-2xl">◆</span>
                Fusion Property
              </Link>
              <p className="mt-4 max-w-xs text-sm text-zinc-400">
                Building the future of property technology through innovation and engineering excellence.
              </p>
              
              {/* Social Icons */}
              <div className="mt-6 flex gap-3">
                {[
                  { href: 'https://twitter.com', icon: '𝕏' },
                  { href: 'https://github.com', icon: '⌘' },
                  { href: 'https://linkedin.com', icon: 'in' },
                ].map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700 text-sm text-zinc-400 transition-all hover:border-indigo-500 hover:bg-indigo-500 hover:text-white"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="mb-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Company
              </h4>
              <ul className="space-y-3 text-sm">
                {['about', 'team', 'portfolio', 'jobs'].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item}`}
                      className="text-zinc-400 transition-colors hover:text-indigo-400"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Content
              </h4>
              <ul className="space-y-3 text-sm">
                {['all content', 'engineering', 'research', 'podcast'].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/content/${item.replace(' ', '-')}`}
                      className="text-zinc-400 transition-colors hover:text-indigo-400"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Legal
              </h4>
              <ul className="space-y-3 text-sm">
                {['privacy', 'terms', 'disclosures', 'sitemap'].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item}`}
                      className="text-zinc-400 transition-colors hover:text-indigo-400"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-8 sm:flex-row">
            <p className="text-xs text-zinc-500">
              © 2026 Fusion Property. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span>Built with</span>
              <span className="gradient-text">♥</span>
              <span>using Next.js</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
