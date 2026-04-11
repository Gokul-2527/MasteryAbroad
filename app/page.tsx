"use client";
import Image from "next/image";
// Tip: Install lucide-react for professional icons: npm install lucide-react
import {
  CheckCircle,
  GraduationCap,
  Globe,
  ShieldCheck,
  MapPin,
  Headphones,
  LaptopIcon,
  AwardIcon,
  Users,
  Coins,
  ArrowRight,
  BookOpen,
  Wrench,
  Layers,
  Briefcase,
  Sparkles,
  TrendingUp,
  Heart,
  Award,
  Clock,
  Star,
} from "lucide-react";
import worldRotate from "../assets/lottie/World-rotation.json";
import worldMap from "../assets/lottie/World-map.json";
import Lottie from "lottie-react";
import { BsPassport } from "react-icons/bs";
import Link from "next/link";
export default function Home() {
  const courses = [
    {
      title: "Undergraduate Programs (Bachelor's Degrees)",
      description:
        "Undergraduate programs are typically the first level of university studies, lasting 3 to 4 years depending on the country and course...",
      icon: <GraduationCap className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
    },
    {
      title: "Higher National Diplomas (HNDs)",
      description:
        "HNDs are work-related (vocational) higher education qualifications offered mainly in the UK and select institutions globally...",
      icon: <BookOpen className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
    },
    {
      title: "Postgraduate Programs (Master's Degrees)",
      description:
        "Postgraduate or Master's degrees are advanced academic programs for students who have completed a bachelor's degree...",
      icon: <Layers className="w-6 h-6" />,
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-600",
    },
    {
      title: "Diplomas and Advanced Diplomas",
      description:
        "Diploma courses are career-focused qualifications designed to provide industry-specific knowledge and practical skills...",
      icon: <Briefcase className="w-6 h-6" />,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
    },
    {
      title: "Research Degrees (MPhil/PhD/Doctorate)",
      description:
        "Research degrees focus on original academic research and are suited for students interested in academic...",
      icon: <Briefcase className="w-6 h-6" />,
      color: "from-rose-500 to-pink-500",
      bgColor: "bg-rose-50",
      textColor: "text-rose-600",
    },
    {
      title: "Vocational Education and Training (VET)",
      description:
        "VET programs focus on practical skills and industry-based learning, often linked to specific trades or careers...",
      icon: <Wrench className="w-6 h-6" />,
      color: "from-cyan-500 to-blue-500",
      bgColor: "bg-cyan-50",
      textColor: "text-cyan-600",
    },
  ];
  const reviews = [
    {
      name: "Alex Johnson",
      university: "University of Toronto",
      country: "Canada",
      rating: 5,
      image: "/students/People.jpg",
      desc: "MasteryAbroad made my dream of studying in Canada a reality. Their visa assistance was seamless, and I felt supported at every step of the application process.",
    },
    {
      name: "Priya Sharma",
      university: "Technical University of Munich",
      country: "Germany",
      rating: 5,
      image: "/students/People.jpg",
      desc: "I was worried about the language barrier and free tuition requirements in Germany, but the consultants here guided me perfectly. Highly recommended!",
    },
    {
      name: "Liam Smith",
      university: "University of Oxford",
      country: "UK",
      rating: 5,
      image: "/students/People.jpg",
      desc: "The scholarship guidance was a game-changer for me. I managed to secure a partial scholarship that made my UK education much more affordable.",
    },
    {
      name: "Sarah Chen",
      university: "University of Melbourne",
      country: "Australia",
      rating: 4,
      image: "/students/People.jpg",
      desc: "From university selection to post-landing support, the team was professional and responsive. Australia has been an incredible experience so far.",
    },
    {
      name: "David Okafor",
      university: "Harvard University",
      country: "USA",
      rating: 5,
      image: "/students/People.jpg",
      desc: "Navigating the US Ivy League applications is daunting, but MasteryAbroad provided the strategic edge I needed for my successful admission.",
    },
  ];
  const Userbenefits = [
    {
      title: "Global Recognition",
      desc: "Earn qualifications that are respected and recognized by top employers and institutions across the globe.",
      icon: <Globe className="w-6 h-6" />,
      gradient: "from-blue-500 to-cyan-500",
      stat: "2000+",
      statLabel: "Global Partners",
    },
    {
      title: "Multicultural Growth",
      desc: "Immerse yourself in a diverse learning environment that builds your global network and cultural intelligence.",
      icon: <Users className="w-6 h-6" />,
      gradient: "from-purple-500 to-pink-500",
      stat: "100+",
      statLabel: "Nationalities",
    },
    {
      title: "Career Advancement",
      desc: "Unlock high-paying career opportunities and clear pathways for immigration in the world's strongest economies.",
      icon: <Briefcase className="w-6 h-6" />,
      gradient: "from-emerald-500 to-teal-500",
      stat: "95%",
      statLabel: "Employed Within 6 Months",
    },
    {
      title: "Work While Studying",
      desc: "Support your lifestyle with part-time work rights (up to 20-24 hours/week) available in most major study destinations.",
      icon: <Coins className="w-6 h-6" />,
      gradient: "from-orange-500 to-red-500",
      stat: "20-24 hrs",
      statLabel: "Work Hours/Week",
    },
    {
      title: "Post-Study Work Rights",
      desc: "Gain valuable international work experience with generous stay-back visas after completing your degree.",
      icon: <ShieldCheck className="w-6 h-6" />,
      gradient: "from-rose-500 to-pink-500",
      stat: "2-3 years",
      statLabel: "Stay Back Period",
    },
    {
      title: "Practical Learning",
      desc: "Benefit from industry-focused curriculums that prioritize hands-on experience and real-world application.",
      icon: <GraduationCap className="w-6 h-6" />,
      gradient: "from-indigo-500 to-blue-500",
      stat: "70%",
      statLabel: "Practical Components",
    },
  ];
  const benefits = [
    { title: "Free Consultation", icon: <Headphones className="w-6 h-6" /> },
    { title: "University Selection", icon: <MapPin className="w-6 h-6" /> },
    { title: "Visa Assistance", icon: <ShieldCheck className="w-6 h-6" /> },
    {
      title: "Scholarship Guidance",
      icon: <CheckCircle className="w-6 h-6" />,
    },
    { title: "Application Support", icon: <Globe className="w-6 h-6" /> },
    {
      title: "Post Landing Support",
      icon: <CheckCircle className="w-6 h-6" />,
    },
  ];

  const countries = [
    {
      name: "Canada",
      image: "/countries/canada.jpg",
      flag: "/flags/Canada-Flag.png",
      desc: "PR opportunities & top-tier tech hubs.",
      path: "/countries/canada",
      features: [
        "World-class universities with globally recognized qualifications.",
        "3-year post-study work visa for eligible graduates.",
        "Safe, peaceful, and student-friendly environment.",
        "Focus on practical learning and research-based teaching.",
        "Work part-time up to 20 hours/week during studies.",
      ],
    },
    {
      name: "United Kingdom",
      image: "/countries/UK.avif",
      flag: "/flags/UK-Flag.png",
      desc: "Short duration courses & rich heritage.",
      path: "/countries/uk",
      features: [
        "Home to world-renowned Ivy League-equivalent universities.",
        "2-year Graduate Route post-study work permit.",
        "Intensive 1-year Master's programs saving time and tuition.",
        "Global hub for finance, arts, and cutting-edge technology.",
        "Extensive scholarship opportunities for international students.",
      ],
    },
    {
      name: "Malaysia",
      image: "/countries/Malaysia.jpg",
      flag: "/flags/Malaysia-Flag.jpg",
      desc: "Affordable excellence & cultural diversity.",
      path: "/countries/malaysia",
      features: [
        "High-quality education at a fraction of Western costs.",
        "Twining programs with top UK and Australian universities.",
        "Low cost of living with a high standard of modern infrastructure.",
        "English-speaking environment in a multicultural society.",
        "Simplified visa procedures and high visa approval rates.",
      ],
    },
    {
      name: "Germany",
      image: "/countries/Germany.jpeg",
      flag: "/flags/Germany-Flag.avif",
      desc: "Free education & engineering excellence.",
      path: "/countries/germany",
      features: [
        "No or very low tuition fees at public universities.",
        "Global leader in Engineering, Technology, and Innovation.",
        "18-month post-study work visa to find a career.",
        "Strong economy with high demand for skilled professionals.",
        "Rich cultural experience in the heart of Europe.",
      ],
    },
    {
      name: "Ireland",
      image: "/countries/Ireland.jpg",
      flag: "/flags/Ireland-Flag.avif",
      path: "/countries/ireland",
      desc: "Europe's tech hub with great post-study work.",
      features: [
        "European headquarters for Google, Apple, and Meta.",
        "2-year stay-back option for postgraduate students.",
        "Only English-speaking country in the Eurozone.",
        "One of the world's most friendly and safest countries.",
        "Rapidly growing economy with vast networking potential.",
      ],
    },
    {
      name: "USA",
      image: "/countries/USA.jpg",
      flag: "/flags/USA-Flag.avif",
      desc: "The global gold standard of education.",
      path: "/countries/usa",
      features: [
        "Home to the highest number of top-ranked global universities.",
        "STEM OPT extension allowing up to 3 years of work.",
        "Unmatched research facilities and funding opportunities.",
        "Diverse campus life with students from every corner of the globe.",
        "Focus on holistic development and flexible curriculum.",
      ],
    },
  ];
  const achievements = [
    { title: "Years of Experience", value: "5+", icon: <LaptopIcon /> },
    { title: "Success Story", value: "1,000+", icon: <AwardIcon /> },
    { title: "Country Programs", value: "14+", icon: <BsPassport /> },
  ];

  return (
    <main className="bg-white">
      {/* HERO SECTION - Refined with Glassmorphism */}
      <section className="relative h-[85vh] min-h-150 flex items-center overflow-hidden">
        <Image
          src={require("../assets/images/Hero-section-2.avif")}
          alt="Hero"
          fill
          priority
          className="object-cover scale-105" // Slight scale for depth
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl backdrop-blur-sm bg-white/10 p-8 rounded-3xl border border-white/20">
            <span className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-4 block">
              Your Future Awaits
            </span>
            <h1 className="text-6xl font-extrabold text-white leading-tight mb-6">
              Master Your <span className="primary-text ">Global</span> Journey
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              We provide expert guidance to help you navigate the complexities
              of international education and secure your spot in world-class
              universities.
            </p>
            <div className="flex gap-4">
              <button className="primary-bg hover:btn-gold text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105">
                Book Free Consultation
              </button>
              <Link
                href="/courses/undergraduate"
                className="border border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-black transition-all"
              >
                Explore Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-4 py-2 mb-6">
              <GraduationCap className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                Academic Programs
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Courses
            </h2>
            <p className="text-xl text-gray-600">What We Offer</p>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-transparent"
              >
                {/* Icon */}
                <div
                  className={`${course.bgColor} w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className={course.textColor}>{course.icon}</div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                  {course.description}
                </p>

                {/* Explore Link */}
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:gap-3 transition-all group/btn">
                  Explore more
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12">
            <Link
              href="/courses/undergraduate"
              className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 hover:shadow-xl"
            >
              View All Programs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <style jsx>{`
          .line-clamp-3 {
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        `}</style>
      </section>

      <section className="relative py-24 overflow-hidden bg-white">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-linear-to-b from-gray-50 via-white to-gray-50" />
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-blue-200 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-blue-200 to-transparent" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Key Benefits for{" "}
              <span className="bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                International Students
              </span>
            </h2>
            <p className="text-xl text-gray-600">
              MasteryAbroad provides the bridge to your global future with
              comprehensive benefits designed for student success.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Userbenefits.map((item, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-2xl p-8 transition-all duration-500 hover:shadow-2xl border border-gray-100 hover:border-transparent"
              >
                {/* Hover Gradient Background */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-linear-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                {/* Top Gradient Border */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-linear-to-r ${item.gradient} rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                />

                {/* Icon Container */}
                <div
                  className={`relative w-14 h-14 rounded-xl bg-linear-to-br ${item.gradient} p-px mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className="w-full h-full rounded-xl bg-white flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                    <div
                      className={`text-gray-700 group-hover:text-white transition-colors duration-300`}
                    >
                      {item.icon}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {item.desc}
                </p>

                {/* Stat Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full group-hover:bg-linear-to-r group-hover:from-blue-50 group-hover:to-cyan-50 transition-all duration-300">
                  <TrendingUp className="w-3 h-3 text-blue-600" />
                  <span className="text-xs font-semibold text-gray-700 group-hover:text-blue-600">
                    {item.stat} {item.statLabel}
                  </span>
                </div>

                {/* Bottom Decorative Line */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-linear-to-r from-transparent via-blue-500 to-transparent group-hover:w-2/3 transition-all duration-500" />
              </div>
            ))}
          </div>

          {/* Trust Badges */}
          <div className="mt-16 pt-8 border-t border-gray-100">
            <div className="flex flex-wrap justify-center items-center gap-8">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-500" />
                <span className="text-sm text-gray-600">
                  Trusted by 10,000+ Students
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-500" />
                <span className="text-sm text-gray-600">
                  10+ Years of Excellence
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-blue-500" />
                <span className="text-sm text-gray-600">
                  98% Satisfaction Rate
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">
                Testimonials
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900">
                What Our Students Say
              </h3>
            </div>
            <div className="hidden md:flex gap-4 mt-6 md:mt-0">
              <p className="text-gray-500 italic">
                Swipe to explore success stories →
              </p>
            </div>
          </div>

          {/* Carousel Container */}
          <div className="flex gap-6 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar">
            {reviews.map((review, i) => (
              <div
                key={i}
                className="min-w-75 md:min-w-112.5 snap-center bg-white rounded-3xl p-8 shadow-xl shadow-blue-900/5 border border-gray-100 relative group transition-all duration-300 hover:-translate-y-2"
              >
                {/* Floating Quote Icon */}
                <div className="absolute top-8 right-8 text-blue-100 group-hover:text-blue-600 transition-colors duration-500">
                  <svg
                    width="45"
                    height="35"
                    viewBox="0 0 45 35"
                    fill="currentColor"
                  >
                    <path d="M13.5 0C6.044 0 0 6.044 0 13.5c0 4.5 2.25 10.5 6.75 13.5 4.5 3 6.75 6 6.75 8h4.5c0-4-2.25-9-6.75-12-4.5-3-4.5-6-4.5-8.5 0-4.142 3.358-7.5 7.5-7.5h4.5V0h-9zm22.5 0c-7.456 0-13.5 6.044-13.5 13.5 0 4.5 2.25 10.5 6.75 13.5 4.5 3 6.75 6 6.75 8h4.5c0-4-2.25-9-6.75-12-4.5-3-4.5-6-4.5-8.5 0-4.142 3.358-7.5 7.5-7.5h4.5V0H36z" />
                  </svg>
                </div>

                {/* Star Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, index) => (
                    <span
                      key={index}
                      className={
                        index < review.rating
                          ? "text-orange-400"
                          : "text-gray-200"
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-600 text-lg leading-relaxed mb-8 italic">
                  "{review.desc}"
                </p>

                {/* Student Info */}
                <div className="flex items-center gap-4 border-t pt-6">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-blue-600 p-0.5">
                    <Image
                      src={review.image}
                      alt={review.name}
                      fill
                      className="object-cover rounded-full"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                    <p className="text-sm text-blue-600 font-medium">
                      {review.university},{" "}
                      <span className="text-gray-500">{review.country}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Scrollbar CSS (Add to global CSS or use tailwind) */}
        <style jsx>{`
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </section>
      {/* COUNTRIES - Destination Cards */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-xl">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Popular Study Destinations
              </h2>
              <p className="text-gray-600">
                Choose from the world's most welcoming and prestigious academic
                hubs.
              </p>
            </div>
            <Link
              href="/countries/canada"
              className="mt-6 md:mt-0 text-blue-600 font-bold border-b-2 border-blue-600 pb-1"
            >
              View All Destinations
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {countries.map((country, i) => (
              <div
                key={i}
                className="group relative rounded-3xl overflow-hidden shadow-xl h-112.5 bg-slate-900"
              >
                {/* Background Image */}
                <Image
                  src={country.image}
                  alt={country.name}
                  fill
                  className="object-cover group-hover:scale-110 group-hover:opacity-40 transition-all duration-700"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

                {/* Floating Flag */}
                <div className="absolute top-6 right-6 z-10">
                  <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-full border border-white/20 group-hover:scale-110 transition-transform duration-500">
                    <Image
                      src={country.flag}
                      alt={country.name}
                      width={40}
                      height={40}
                      className="rounded-full h-10 w-10 object-cover"
                    />
                  </div>
                </div>

                {/* Content Container */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  {/* Country Name */}
                  <h3 className="text-3xl font-bold text-white mb-2 translate-y-0 group-hover:-translate-y-2 transition-transform duration-500">
                    {country.name}
                  </h3>

                  {/* Short Description (Visible initially) */}
                  <p className="text-blue-400 font-medium mb-4 group-hover:hidden transition-all">
                    {country.desc}
                  </p>

                  {/* Detailed Features (Visible on Hover) */}
                  <div className="hidden group-hover:block transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
                    <ul className="space-y-2 mb-6">
                      {country.features?.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-gray-200 text-xs leading-relaxed"
                        >
                          <span className="text-blue-400 mt-1">✔</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Button */}
                  <Link href={country.path}>
                    <button className="group/btn relative px-6 py-3 bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                      {/* Button shine effect */}
                      <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />

                      <div className="flex items-center gap-2 text-white font-semibold text-sm">
                        <span>Explore {country.name}</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:scale-110 transition-all duration-300" />
                      </div>
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 px-6 primary-bg">
        <div className="  rounded-[3rem] relative overflow-hidden p-8 md:p-16 flex flex-col lg:flex-row items-center">
          {/* LEFT CONTENT */}
          <div className="flex-1 z-10 w-full">
            {/* Sub-header */}
            <div className="flex items-center gap-2 text-white mb-6 font-bold tracking-[0.2em] text-sm group">
              <span className="text-orange-500 animate-pulse">★</span>
              OUR ACHIEVEMENT
              <span className="text-orange-500 animate-pulse">★</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-16 leading-tight">
              We Proudly Represent
            </h2>

            {/* STATS ROW */}
            <div className="flex flex-wrap items-center gap-8 md:gap-12">
              {achievements.map((item, i) => (
                <div key={i} className="flex items-center gap-6 relative group">
                  {/* SVG Icon (Placeholder - replace with your actual SVG components) */}
                  <div className="text-white/80 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    {/* Example Icon */}
                    <svg
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        d="M4 19h16M4 5h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2z"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  {/* Text Content */}
                  <div className="flex flex-col">
                    <span className="text-4xl md:text-5xl font-black text-white tracking-tighter">
                      {item.value}
                    </span>
                    <span className="text-blue-200/70 text-sm md:text-base font-medium mt-1">
                      {item.title}
                    </span>
                  </div>

                  {/* Dotted Divider - Only between items */}
                  {i !== achievements.length - 1 && (
                    <div className="hidden lg:block h-12 w-px border-l-2 border-dotted border-orange-500/50 mx-4" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT CONTENT: FLOATING GLOBE */}
          <div className="relative mt-12 lg:mt-0">
            {/* Worldwide Badge */}
            <div className="absolute top-4 left-0 bg-white shadow-2xl rounded-full px-4 py-1.5 flex items-center gap-2 z-20 animate-bounce">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
              <span className="text-[#060370] font-black text-[10px] uppercase tracking-tighter">
                Worldwide
              </span>
            </div>

            {/* Lottie Container */}
            <div className="w-75 h-75 md:w-112.5 md:h-112.5 lg:scale-125 lg:translate-x-12">
              <Lottie animationData={worldRotate} loop={true} />
            </div>

            {/* Decorative Glow */}
            <div className="absolute inset-0 bg-blue-400/20 blur-[100px] rounded-full -z-10" />
          </div>

          {/* Background Decorative Circles */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        </div>
        <div className="">
          <Lottie animationData={worldMap} loop={true} />
        </div>
      </section>
      <section className="py-24 bg-linear-to-br from-white to-gray-100 relative overflow-hidden">
        {/* Decorative Background Element */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-white rounded-[3rem] shadow-2xl shadow-blue-900/10 border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left Side: Text Content */}
              <div className="p-10 md:p-16 lg:p-20">
                <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">
                  Contact Us
                </h2>
                <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Let’s Discuss <br /> The Details
                </h3>
                <p className="text-gray-600 text-lg mb-10 leading-relaxed max-w-md">
                  We provide personalized solutions, selecting the ideal country
                  and status, and guide you through every step of the process.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 transition-all hover:-translate-y-1 active:scale-95">
                    Book a Call Now
                  </button>
                  <button className="border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 text-gray-700 px-8 py-4 rounded-2xl font-bold text-lg transition-all">
                    View All Services
                  </button>
                </div>
              </div>

              {/* Right Side: Messenger Box */}
              <div className="bg-gray-50 p-10 md:p-16 lg:p-20 flex flex-col justify-center items-center text-center border-l border-gray-100">
                <div className="mb-8 relative">
                  {/* Animated Ping for the WhatsApp Icon */}
                  <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20" />
                  <div className="relative w-20 h-20 bg-green-500 rounded-3xl flex items-center justify-center shadow-xl shadow-green-200 text-white">
                    <svg
                      className="w-10 h-10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                </div>

                <h4 className="text-2xl font-bold text-gray-900 mb-2">
                  Prefer Messengers?
                </h4>
                <p className="text-gray-500 mb-8">
                  Click below to chat with our expert advisor instantly.
                </p>

                <a
                  href="https://wa.me/your-number"
                  target="_blank"
                  className="group flex items-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white px-10 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-green-200"
                >
                  <span>WhatsApp</span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
