export interface FaceGenerator {
  id: string;
  name: string;
  description: string;
  url: string;
  tags: string[];
  category: string;
  imageUrl: string;
}

export const faceGenerators: FaceGenerator[] = [
  {
    id: 'minecraft-block',
    name: 'Minecraft Style Block Maker',
    description: 'This Picrew square face maker features a unique Minecraft-inspired art style. Perfect for creating blocky avatars for Discord, Minecraft servers, or gaming profiles.',
    url: 'https://picrew.me/image_maker/123456',
    tags: ['Minecraft', 'Pixel', 'Gaming'],
    category: 'minecraft-style',
    imageUrl: '/minecraft-style.png'
  },
  {
    id: 'retro-pixel',
    name: 'Retro Pixel Square Face',
    description: 'A nostalgic retro pixel art generator that creates charming square faces. Ideal for 8-bit game fans and those wanting a vintage look.',
    url: 'https://picrew.me/image_maker/234567',
    tags: ['Retro', 'Pixel', 'Vintage'],
    category: 'retro-pixel',
    imageUrl: '/retro-pixel.png'
  },
  {
    id: 'anime-cube',
    name: 'Anime Cube Face Creator',
    description: 'Combine anime aesthetics with blocky design in this unique generator. Create cute square face anime characters with endless customization options.',
    url: 'https://picrew.me/image_maker/345678',
    tags: ['Anime', 'Cube', 'Cute'],
    category: 'anime-cube',
    imageUrl: '/anime-cube.png'
  },
  {
    id: 'gaming-profile',
    name: 'Gaming Profile Picture Maker',
    description: 'Designed specifically for gamers, this generator creates bold, eye-catching square face avatars perfect for Twitch, YouTube, and gaming communities.',
    url: 'https://picrew.me/image_maker/456789',
    tags: ['Gaming', 'Profile', 'Blocky'],
    category: 'gaming-profile',
    imageUrl: '/gaming-profile.png'
  },
  {
    id: 'minimalist-blocky',
    name: 'Minimalist Blocky Avatar',
    description: 'A clean, minimalist take on square face avatars. Perfect for those who prefer simplicity with a touch of style.',
    url: 'https://picrew.me/image_maker/567890',
    tags: ['Minimalist', 'Blocky', 'Simple'],
    category: 'minimalist-blocky',
    imageUrl: '/minimalist-blocky.png'
  },
  {
    id: 'roblox-style',
    name: 'Roblox Style Square Face',
    description: 'Roblox-inspired square face generator that captures the iconic Roblox aesthetic. Great for Roblox players and fans.',
    url: 'https://picrew.me/image_maker/678901',
    tags: ['Roblox', 'Gaming', 'Blocky'],
    category: 'roblox-style',
    imageUrl: '/roblox-style.png'
  }
]