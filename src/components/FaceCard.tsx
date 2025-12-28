import React from 'react'
import Image from 'next/image'
import { FaceGenerator } from '../lib/data'

interface FaceCardProps {
  generator: FaceGenerator
}

const FaceCard: React.FC<FaceCardProps> = ({ generator }) => {
  return (
    <div 
      id={generator.category}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all-300"
    >
      {/* Image */}
      <div className="aspect-video bg-gray-100 relative overflow-hidden">
        <Image
          src={generator.imageUrl}
          alt={generator.name}
          fill
          className="object-cover transition-transform hover:scale-105"
          quality={80}
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
          priority={false}
        />
      </div>
      
      {/* Content */}
      <div className="p-6">
        {/* Category Badge */}
        <div className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {generator.category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-bold text-dark mb-3">
          {generator.name}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 mb-4 line-clamp-3">
          {generator.description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {generator.tags.map((tag, index) => (
            <span 
              key={index}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* Action Button */}
        <a 
          href={generator.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="block w-full bg-primary text-white text-center py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all"
        >
          Create Now
        </a>
      </div>
    </div>
  )
}

export default FaceCard