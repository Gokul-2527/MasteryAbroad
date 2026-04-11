/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '**',
      }, {
        protocol: 'https',
        hostname: 'static.sliit.lk',
        pathname: '**',
      },{
        protocol: 'https',
        hostname: 'www.uvic.ca',
        pathname: '**',
      },{
        protocol: 'https',
        hostname: 'c8.alamy.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'flagcdn.com', // Add this if you are using the flags from the previous code
        pathname: '**',
      },
    ],
  },
}

export default nextConfig