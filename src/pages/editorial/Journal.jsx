import React from 'react';
import { Link } from 'react-router-dom';

const journalPosts = [
  {
    id: 1,
    title: 'The Art of Quiet Luxury',
    excerpt: 'Exploring the philosophy behind understated elegance and why less truly is more in modern fashion.',
    date: 'May 28, 2026',
    category: 'Philosophy',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    readTime: '5 min read'
  },
  {
    id: 2,
    title: 'Sustainable Fabrics: A Guide',
    excerpt: 'From organic cotton to recycled cashmere — understanding the materials that shape our future.',
    date: 'May 20, 2026',
    category: 'Sustainability',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    readTime: '8 min read'
  },
  {
    id: 3,
    title: 'Building a Capsule Wardrobe',
    excerpt: 'How to curate 30 pieces that work together effortlessly for every season and occasion.',
    date: 'May 12, 2026',
    category: 'Style Guide',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    readTime: '6 min read'
  },
  {
    id: 4,
    title: 'Behind the Seams: Our Artisans',
    excerpt: 'A look inside the workshops where skilled hands bring every garment to life with precision and passion.',
    date: 'May 5, 2026',
    category: 'Craftsmanship',
    image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    readTime: '7 min read'
  },
  {
    id: 5,
    title: 'The Colour of the Season',
    excerpt: 'Exploring this season\'s most compelling palette — muted earth tones that whisper sophistication.',
    date: 'Apr 28, 2026',
    category: 'Trends',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    readTime: '4 min read'
  },
  {
    id: 6,
    title: 'Linen: The Summer Essential',
    excerpt: 'Why this ancient fabric remains the most elegant choice for warm-weather dressing.',
    date: 'Apr 20, 2026',
    category: 'Materials',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cda3a05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    readTime: '5 min read'
  }
];

const Journal = () => {
  const [featuredPost, ...otherPosts] = journalPosts;

  return (
    <div className="flex flex-col min-h-screen pt-12">
      {/* Header Section */}
      <div className="text-center mb-16 px-6">
        <p className="text-xs tracking-widest uppercase text-gray-400 mb-4">Stories & Perspectives</p>
        <h1 className="text-4xl font-serif text-black mb-4">Journal</h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto">
          Thoughts on design, craft, sustainability, and the art of intentional living.
        </p>
      </div>

      <section className="px-6 md:px-12 max-w-[1400px] mx-auto w-full mb-24">
        {/* Featured Post */}
        <div className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
              <img 
                src={featuredPost.image} 
                alt={featuredPost.title} 
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-xs tracking-widest uppercase text-gray-400 mb-4">
                {featuredPost.category} &mdash; {featuredPost.date}
              </p>
              <h2 className="text-2xl md:text-3xl font-serif text-black mb-4">{featuredPost.title}</h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">{featuredPost.excerpt}</p>
              <div className="flex items-center gap-4">
                <span className="text-xs tracking-widest uppercase text-black font-medium border-b border-black pb-1 cursor-pointer hover:text-gray-600 hover:border-gray-600 transition-colors">
                  Read More
                </span>
                <span className="text-xs text-gray-400">{featuredPost.readTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-b border-gray-100 mb-16"></div>

        {/* Other Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {otherPosts.map(post => (
            <article key={post.id} className="group cursor-pointer">
              <div className="aspect-[4/3] bg-gray-100 overflow-hidden mb-6">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="text-xs tracking-widest uppercase text-gray-400 mb-3">
                {post.category} &mdash; {post.date}
              </p>
              <h3 className="text-lg font-serif text-black mb-2 group-hover:text-gray-600 transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{post.excerpt}</p>
              <span className="text-xs text-gray-400">{post.readTime}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Journal;
