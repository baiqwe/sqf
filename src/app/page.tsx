import React, { useState } from 'react'
import Image from 'next/image'
import FaceCard from '../components/FaceCard'
import { faceGenerators, FaceGenerator } from '../lib/data'

export default function Home() {
  const [selectedTag, setSelectedTag] = useState('All')

  // Filter generators by tag
  const filteredGenerators = selectedTag === 'All'
    ? faceGenerators
    : faceGenerators.filter(generator => 
        generator.tags.some(tag => tag.toLowerCase() === selectedTag.toLowerCase())
      )

  // Random generator function
  const handleRandomGenerator = () => {
    const randomIndex = Math.floor(Math.random() * faceGenerators.length)
    const randomGenerator = faceGenerators[randomIndex]
    window.open(randomGenerator.url, '_blank', 'noopener noreferrer')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center py-16 mb-12">
        <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold text-dark mb-6">
          Create Your Viral Square Face Avatar Online
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-10">
          Discover the best selection of blocky, Minecraft-style, and pixel art face generators
          from around the web. Start creating your unique avatar today!
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button 
            className="bg-primary text-white px-6 py-2 sm:px-8 sm:py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all text-sm sm:text-base"
            onClick={() => document.getElementById('grid-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start Creating
          </button>
          <button 
            className="border-2 border-primary text-primary px-6 py-2 sm:px-8 sm:py-3 rounded-lg font-semibold hover:bg-primary/10 transition-all text-sm sm:text-base"
            onClick={handleRandomGenerator}
          >
            Random Generator
          </button>
        </div>
        {/* Hero Image */}
        <div className="w-full max-w-3xl mx-auto bg-white p-4 rounded-xl shadow-lg">
          <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src="/placeholder-hero.png"
              alt="Square Face Examples"
              width={1200}
              height={630}
              className="rounded-lg object-cover"
              quality={80}
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
              priority={true}
            />
          </div>
        </div>
      </section>

      {/* Tag Filter */}
      <section className="mb-12">
        <div className="flex flex-wrap gap-2 justify-center">
          <button 
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${selectedTag === 'All' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            onClick={() => setSelectedTag('All')}
          >
            All
          </button>
          <button 
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${selectedTag === 'Minecraft' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            onClick={() => setSelectedTag('Minecraft')}
          >
            Minecraft
          </button>
          <button 
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${selectedTag === 'Pixel' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            onClick={() => setSelectedTag('Pixel')}
          >
            Pixel Art
          </button>
          <button 
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${selectedTag === 'Anime' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            onClick={() => setSelectedTag('Anime')}
          >
            Anime
          </button>
          <button 
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${selectedTag === 'Retro' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            onClick={() => setSelectedTag('Retro')}
          >
            Retro
          </button>
          <button 
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${selectedTag === 'Gaming' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            onClick={() => setSelectedTag('Gaming')}
          >
            Gaming
          </button>
        </div>
      </section>

      {/* Grid List */}
      <section id="grid-section" className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGenerators.map(generator => (
            <FaceCard key={generator.id} generator={generator} />
          ))}
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="bg-white p-8 rounded-xl shadow-md mb-12">
        <h2 className="text-2xl font-bold mb-4">Why Square Faces Are So Popular</h2>
        <p className="text-gray-600 mb-4">
          Square faces have taken the internet by storm, becoming a viral sensation across social media platforms. 
          The appeal lies in their simplicity and versatility, allowing users to create unique, recognizable avatars 
          that stand out from traditional profile pictures.
        </p>
        <p className="text-gray-600 mb-4">
          Inspired by video game aesthetics like Minecraft and retro pixel art, square face generators offer a playful 
          way to express individuality. They're perfect for gamers, content creators, and anyone looking to add 
          a fun twist to their online presence.
        </p>
        <p className="text-gray-600">
          Whether you're creating a profile picture for Discord, Twitter, or Twitch, a square face avatar is sure 
          to grab attention and showcase your personality in a creative way.
        </p>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 py-8">
        <p>&copy; 2025 Square Face Generator. All rights reserved.</p>
      </footer>
    </div>
  )
}