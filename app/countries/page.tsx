"use client";
import React from "react";
import Image from "next/image";
import {
  MapPin,
  GraduationCap,
  Wallet,
  FileText,
  CheckCircle,
  Star,
  Users,
  TrendingUp,
  Award,
} from "lucide-react";

export default function AustraliaDetail() {
  const universities = [
    {
      name: "University of Melbourne",
      rank: "#1 in Australia",
      tag: "Employability",
      img: "https://static.sliit.lk/wp-content/uploads/2024/10/28052224/University-of-Melbourne.jpg",
    },
    {
      name: "Australian National University",
      rank: "#1 for Research",
      tag: "Academic Excellence",
      img: "https://www.uvic.ca/international-experiences/_assets/images/content-main/australian-national-university-720x405.jpg",
    },
    {
      name: "University of Sydney",
      rank: "Top 20 Global",
      tag: "State-of-the-art",
      img: "https://images.unsplash.com/photo-1631434997220-faaed74da01e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dW5pdmVyc2l0eSUyMG9mJTIwc3lkbmV5fGVufDB8fDB8fHww",
    },
    {
      name: "University of Queensland",
      rank: "Group of Eight",
      tag: "Research Hub",
      img: "https://c8.alamy.com/comp/2C1WDRH/university-of-queensland-educational-institution-in-brisbane-australia-2C1WDRH.jpg",
    },
  ];

  const costs = [
    { category: "Groceries & Dining", price: "140 – 280" },
    { category: "Utilities (Gas, Power)", price: "10 – 20" },
    { category: "Phone & Internet", price: "15 – 30" },
    { category: "Public Transport", price: "30 – 60" },
    { category: "Personal Vehicle", price: "150 – 260" },
    { category: "Entertainment", price: "80 – 150" },
  ];
  const institutes = [
    {
      name: "University of Melbourne",
      location: "Parkville, Victoria",
      desc: "Ranked #1 in Australia, globally recognized for research excellence and high graduate employability rates.",
      img: "https://static.sliit.lk/wp-content/uploads/2024/10/28052224/University-of-Melbourne.jpg",
      tag: "Rank #1",
    },
    {
      name: "Australian National University",
      location: "Canberra, ACT",
      desc: "Leading the way in arts, social sciences, and physical sciences with a strong focus on international research.",
      img: "https://www.uvic.ca/international-experiences/_assets/images/content-main/australian-national-university-720x405.jpg",
      tag: "Top Research",
    },
    {
      name: "University of Sydney",
      location: "Sydney, NSW",
      desc: "Australia's first university, offering a vibrant campus life and world-class facilities in the heart of the city.",
      img: "https://images.unsplash.com/photo-1631434997220-faaed74da01e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dW5pdmVyc2l0eSUyMG9mJTIwc3lkbmV5fGVufDB8fDB8fHww",
      tag: "Historic",
    },
  ];
  return (
    <div className="bg-white min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=2000"
          alt="Australia Sydney Opera House"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="relative z-10 text-center px-6">
          <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest mb-4 inline-block">
            Study Destinations
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter mb-6">
            Study in <span className="text-blue-400">Australia</span>
          </h1>
          <p className="text-gray-200 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Discover world-class education, vibrant multicultural cities, and a
            future full of global opportunities.
          </p>
        </div>
      </section>

      {/* 2. QUICK STATS BAR */}
      <section className="max-w-7xl mx-auto px-6 -translate-y-12 z-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <Star className="text-yellow-500" />,
              label: "Global Rank",
              val: "3rd Most Popular",
            },
            {
              icon: <GraduationCap className="text-blue-500" />,
              label: "Top Universities",
              val: "8 in Global Top 100",
            },
            {
              icon: <Users className="text-green-500" />,
              label: "Environment",
              val: "Multicultural & Safe",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-3xl shadow-xl flex items-center gap-6 border border-gray-100"
            >
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-2xl">
                {stat.icon}
              </div>
              <div>
                <p className="text-gray-500 text-sm font-medium">
                  {stat.label}
                </p>
                <p className="text-xl font-bold text-gray-900">{stat.val}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="max-w-7xl mx-auto py-16 px-6">
        {/* Container: Flex on desktop, Stack on mobile */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Side: Text Content */}
          <div className="lg:w-2/3">
            <div className="relative border-l-4 border-blue-600 pl-8 py-2">
              <p className="text-xl md:text-2xl font-medium text-gray-800 leading-relaxed italic">
                <span className="text-5xl font-serif text-blue-600 float-left mr-3 mt-1 leading-none">
                  A
                </span>
                Australia stands as the third most popular destination for
                international students globally, following the United States and
                the United Kingdom.
              </p>
              <p className="mt-6 text-gray-600 text-lg leading-loose">
                Its multicultural landscape and inclusive environment make it a
                welcoming choice for students from all over the world,{" "}
                <span className="text-blue-600 font-semibold underline decoration-blue-200 underline-offset-4">
                  especially from India
                </span>
                , where it remains one of the most preferred study-abroad
                destinations.
              </p>
            </div>
          </div>

          {/* Right Side: Image */}
          <div className="lg:w-1/3 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[350px] aspect-[4/3]">
              <Image
                src="/countries/USA.jpg"
                alt="Study in Australia"
                fill
                className="object-cover rounded-[2rem] shadow-xl border-8 border-gray-50"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
        </div>
      </div>
      {/* 3. WORLD CLASS EDUCATION (GRID) */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 tracking-tight leading-tight">
              A Global Hub for <br />
              <span className="text-blue-600">Research & Innovation</span>
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Australia is home to prestigious institutions offering a broad
              spectrum of programs. Many Australian universities lead in
              research and technological innovation, offering students
              cutting-edge resources.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Biology",
                "Business",
                "Engineering",
                "IT",
                "Wildlife Science",
                "Mathematics",
              ].map((tag) => (
                <div
                  key={tag}
                  className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl text-blue-700 font-semibold text-sm"
                >
                  <CheckCircle size={16} /> {tag}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {universities.map((uni, i) => (
              <div
                key={i}
                className={`relative rounded-3xl overflow-hidden h-64 ${
                  i % 2 === 0 ? "translate-y-8" : ""
                }`}
              >
                <Image
                  src={uni.img}
                  alt={uni.name}
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs font-bold text-blue-400 uppercase mb-1">
                    {uni.rank}
                  </p>
                  <p className="text-white font-bold text-sm leading-tight">
                    {uni.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SIMPLE VISA SECTION --- */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Student Visa <span className="text-blue-600">(Subclass 500)</span>
            </h2>
            <p className="text-gray-600 mb-8">
              Your essential gateway to studying in Australia. We provide
              end-to-end guidance to ensure a smooth application process.
            </p>

            <div className="grid gap-4">
              {[
                "Confirmation of Enrolment (CoE)",
                "Overseas Student Health Cover (OSHC)",
                "Genuine Temporary Entrant (GTE) Criteria",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100"
                >
                  <CheckCircle className="text-blue-600 w-5 h-5 flex-shrink-0" />
                  <span className="font-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
            <h3 className="text-lg font-bold mb-6 text-gray-900">
              Visa Application Fees
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between pb-4 border-b border-gray-50">
                <span className="text-gray-600">Base Applicant</span>
                <span className="font-bold text-gray-900">AUD 620</span>
              </div>
              <div className="flex justify-between pb-4 border-b border-gray-50">
                <span className="text-gray-600">Dependent (18+)</span>
                <span className="font-bold text-gray-900">AUD 460</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Dependent (Under 18)</span>
                <span className="font-bold text-gray-900">AUD 150</span>
              </div>
            </div>
            <p className="mt-8 text-xs text-center text-gray-400 italic">
              *Physical visa labels are not required for entry.
            </p>
          </div>
        </div>
      </section>

      {/* --- SIMPLE FINANCIAL SECTION --- */}
      <section className="py-20 bg-gray-50/50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Financial Planning
            </h2>
            <p className="text-gray-600 mt-2">
              A clear breakdown of your investment in Australia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Weekly Costs */}
            <div className="md:col-span-1 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-6">
                Weekly Living Costs
              </h3>
              <ul className="space-y-4">
                {costs.map((c, i) => (
                  <li key={i} className="flex justify-between text-sm">
                    <span className="text-gray-500">{c.category}</span>
                    <span className="font-semibold text-gray-900">
                      AUD {c.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tuition Fees */}
            <div className="md:col-span-2 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-blue-600 p-8 rounded-3xl text-white">
                  <p className="text-blue-100 text-sm font-medium mb-1">
                    Bachelor's Degree
                  </p>
                  <h4 className="text-2xl font-bold">
                    AUD 20k - 45k{" "}
                    <span className="text-lg font-light">/yr</span>
                  </h4>
                </div>
                <div className="bg-gray-900 p-8 rounded-3xl text-white">
                  <p className="text-gray-400 text-sm font-medium mb-1">
                    Master's / Ph.D
                  </p>
                  <h4 className="text-2xl font-bold">
                    AUD 22k - 50k{" "}
                    <span className="text-lg font-light">/yr</span>
                  </h4>
                </div>
              </div>

              {/* Scholarship CTA */}
              <div className="bg-white p-8 rounded-3xl border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-6 shadow-sm">
                <div className="text-center sm:text-left">
                  <h4 className="font-bold text-gray-900">
                    Scholarship Opportunities
                  </h4>
                  <p className="text-gray-500 text-sm">
                    Get expert help to secure merit-based financial aid.
                  </p>
                </div>
                <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap">
                  Check Eligibility
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-black text-gray-900 tracking-tight">
              Top-Ranked <span className="text-blue-600">Institutions</span>
            </h2>
            <p className="text-gray-500 mt-2 max-w-lg">
              Explore the elite Group of Eight (Go8) universities known for
              their academic prestige and global impact.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-bold border border-blue-100">
              8 Global Top 100s
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {institutes.map((uni, i) => (
            <div
              key={i}
              className="group relative h-[450px] w-full rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Background Image */}
              <Image
                src={uni.img}
                alt={uni.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Content Top: Badge */}
              <div className="absolute top-6 left-6">
                <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-4 py-1.5 rounded-full border border-white/30 uppercase tracking-widest">
                  {uni.tag}
                </span>
              </div>

              {/* Content Bottom: Details */}
              <div className="absolute bottom-0 p-8 w-full transform transition-transform duration-500 group-hover:-translate-y-2">
                <div className="flex items-center gap-2 text-blue-400 mb-2">
                  <MapPin size={16} />
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    {uni.location}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 leading-tight">
                  {uni.name}
                </h3>

                <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 h-0 group-hover:h-auto overflow-hidden">
                  {uni.desc}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <button className="text-white text-sm font-bold flex items-center gap-2 hover:text-blue-400 transition-colors">
                    View Programs <Award size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
