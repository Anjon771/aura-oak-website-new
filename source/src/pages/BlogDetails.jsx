import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogs';
import { Breadcrumb } from '../components/Breadcrumb';
import { Clock, ArrowLeft } from 'lucide-react';

export const BlogDetails = () => {
  const { slug } = useParams();
  const post = blogPosts.find(b => b.slug === slug) || blogPosts[0];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb
        items={[
          { label: 'Journal', link: '/blog' },
          { label: post.title }
        ]}
      />

      <div className="space-y-4 text-center">
        <span className="text-xs uppercase tracking-[0.25em] text-gold-700 font-semibold">{post.category}</span>
        <h1 className="font-serif text-3xl sm:text-5xl text-onyx-950 font-normal leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center justify-center gap-4 text-xs text-onyx-500 pt-2">
          <span>By {post.author}</span>
          <span>•</span>
          <span>{post.date}</span>
          <span>•</span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
        </div>
      </div>

      <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-xl border border-sand-200">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
      </div>

      <div
        className="prose prose-onyx max-w-none text-onyx-800 text-sm leading-relaxed space-y-6 font-light"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="pt-8 border-t border-sand-300 flex items-center justify-between">
        <Link to="/blog" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-onyx-900 hover:text-gold-700">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Editorial Journal</span>
        </Link>
      </div>
    </div>
  );
};
