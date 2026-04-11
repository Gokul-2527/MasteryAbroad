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
     domains: [
      "static.sliit.lk",
      "www.uvic.ca",
      "images.unsplash.com",
      "c8.alamy.com",
      "www.monash.edu",
      "www.uwa.edu.au",
      "www.adelaide.edu.au",
    ],
  },
}

export default nextConfig