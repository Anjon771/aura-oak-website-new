import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogs';
import { Breadcrumb } from '../components/Breadcrumb';
import { Clock, ArrowRight, User } from 'lucide-react';

export const Blog = () => {
  const mainPost = blogPosts[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <Breadcrumb items={[{ label: 'Editorial Journal' }]} />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold-700 block">
          Design Essays & Atelier Insights
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-onyx-950 font-normal">
          The AURA & OAK Journal
        </h1>
        <p className="text-xs sm:text-sm text-onyx-600 font-light leading-relaxed">
          Exploring architectural philosophy, Tuscan stone provenance, and minimalist interior styling.
        </p>
      </div>

      {/* Featured Lead Post */}
      <div className="bg-white rounded-3xl overflow-hidden border border-sand-200 shadow-xl grid grid-cols-1 lg:grid-cols-2">
        <div className="aspect-[4/3] lg:aspect-auto overflow-hidden">
          <img src={mainPost.image} alt={mainPost.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
        </div>
        <div className="p-8 lg:p-12 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-xs text-gold-700 font-semibold uppercase tracking-widest">
              <span>{mainPost.category}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-onyx-500 font-normal"><Clock className="w-3.5 h-3.5" /> {mainPost.readTime}</span>
            </div>
            <h2 className="font-serif text-2xl lg:text-3xl text-onyx-900 font-normal leading-snug">
              {mainPost.title}
            </h2>
            <p className="text-xs sm:text-sm text-onyx-600 font-light leading-relaxed">
              {mainPost.excerpt}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-sand-100">
            <div className="flex items-center gap-3">
              <img src={mainPost.authorAvatar} alt={mainPost.author} className="w-9 h-9 rounded-full object-cover" />
              <div>
                <h4 className="text-xs font-semibold text-onyx-900">{mainPost.author}</h4>
                <p className="text-[10px] text-onyx-500">{mainPost.authorTitle}</p>
              </div>
            </div>
            <Link
              to={`/blog/${mainPost.slug}`}
              className="px-5 py-2.5 bg-onyx-950 text-sand-50 hover:bg-gold-600 transition-colors text-xs font-semibold uppercase tracking-wider rounded-xl flex items-center gap-1.5"
            >
              <span>Read Essay</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Grid of Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.slice(1).map((post) => (
          <div key={post.id} className="bg-white rounded-2xl overflow-hidden border border-sand-200 shadow-md flex flex-col justify-between">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-semibold tracking-widest text-gold-700 block mb-1">{post.category}</span>
                <h3 className="font-serif text-xl font-normal text-onyx-900 leading-snug mb-2">{post.title}</h3>
                <p className="text-xs text-onyx-600 line-clamp-3 font-light leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="pt-4 border-t border-sand-100 flex items-center justify-between">
                <span className="text-[11px] text-onyx-500">{post.date}</span>
                <Link to={`/blog/${post.slug}`} className="text-xs font-semibold uppercase tracking-wider text-gold-700 hover:text-gold-900 underline">
                  Read Essay
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
