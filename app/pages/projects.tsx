'use client';

import Link from 'next/link';

export default function Projects() {
  const projects = [
    { title: 'The Zenith Span', category: 'INFRASTRUCTURE', city: 'Copenhagen, Denmark', year: 2023, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCci30C1FtlwDw_c42_oRNak0R2cTMG_6m-HRZwnHEdtGfp6O-6c5Bg1ZWtH0-gF1jeSAbu5LMj2QaEikwQJqtlXZSgyCxFnNErWLz5r7XfKybqolI2QG03FB57NOXTAlyUHqAKTeoDjHiW-aVKdRloeq4LKikWCSYq2FNT4P5n7RNxZa3d2--1TdrzyaM9vCRfNa6IoPQEDGif9oml9Up6JX4wMfTh_3O0bFCriN_PpN_01RvWwFZ3jungUOZ7cok5SW3hRfKZeKW', desc: 'A futuristic bridge spanning a major river with innovative cable-stay design' },
    { title: 'Helix Gardens', category: 'RESIDENTIAL', city: 'Singapore, SG', year: 2022, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbnm_uNFK8-CJ38Fwa4vfesNmmhWDOQ6RkxorpnKPXglDDvLKg6TEwJoxe4ISYELjDJy28WpaJKUnxVlPCwKSHDsur-3ySzIjxKxlr7bAIhTWvK5l-kw4mjvtgrGxh4AUUTeEAXvsMUscqhW7qFKLI90xF02dp9Dly0C1LhotpQxyoQ82j3xYvBJ5e4TIuil86U80IOAapiXqhjfjvmRX6z7cBCuJXv6m09BrfGwTvuEaY1bf_uH_NYH1WwW7RvhT173-UO3w77y1N', desc: 'Eco-friendly skyscraper with integrated vertical gardens' },
    { title: 'Nexus HQ', category: 'COMMERCIAL', city: 'Austin, Texas', year: 2024, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSulxAQiMdzx7ce09ggbPhBP26bVCSb2HWPC1uZkvDhDmrIE3ZSsdKI_kGIljzQWcn1nr8RFPYxt2RRQd69A5degHN-5WjyMHRIYMpAHQDiIN_cpGCy34alKkhqxduGnrurm9ZgZmKEs1F9zowE1ML9Lop7rT5MGoxGnWA7aFGeFyYBVjlPSip89Li-UM8U6AO0G29IyRStnR4v1ZNiox_zLOHeumvsn1FIOTbK8YKyBlcSpa6AVezchgOxsJ3N_vU9oxj3uYskFoy', desc: 'Premium corporate headquarters with smart building technology' },
    { title: 'Metro Connect', category: 'INFRASTRUCTURE', city: 'London, UK', year: 2023, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCci30C1FtlwDw_c42_oRNak0R2cTMG_6m-HRZwnHEdtGfp6O-6c5Bg1ZWtH0-gF1jeSAbu5LMj2QaEikwQJqtlXZSgyCxFnNErWLz5r7XfKybqolI2QG03FB57NOXTAlyUHqAKTeoDjHiW-aVKdRloeq4LKikWCSYq2FNT4P5n7RNxZa3d2--1TdrzyaM9vCRfNa6IoPQEDGif9oml9Up6JX4wMfTh_3O0bFCriN_PpN_01RvWwFZ3jungUOZ7cok5SW3hRfKZeKW', desc: 'Advanced rapid transit system connecting five major hubs' },
    { title: 'Verde Residences', category: 'RESIDENTIAL', city: 'Barcelona, Spain', year: 2024, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbnm_uNFK8-CJ38Fwa4vfesNmmhWDOQ6RkxorpnKPXglDDvLKg6TEwJoxe4ISYELjDJy28WpaJKUnxVlPCwKSHDsur-3ySzIjxKxlr7bAIhTWvK5l-kw4mjvtgrGxh4AUUTeEAXvsMUscqhW7qFKLI90xF02dp9Dly0C1LhotpQxyoQ82j3xYvBJ5e4TIuil86U80IOAapiXqhjfjvmRX6z7cBCuJXv6m09BrfGwTvuEaY1bf_uH_NYH1WwW7RvhT173-UO3w77y1N', desc: 'Sustainable luxury residential complex with community spaces' },
    { title: 'Tech Park Dubai', category: 'COMMERCIAL', city: 'Dubai, UAE', year: 2023, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSulxAQiMdzx7ce09ggbPhBP26bVCSb2HWPC1uZkvDhDmrIE3ZSsdKI_kGIljzQWcn1nr8RFPYxt2RRQd69A5degHN-5WjyMHRIYMpAHQDiIN_cpGCy34alKkhqxduGnrurm9ZgZmKEs1F9zowE1ML9Lop7rT5MGoxGnWA7aFGeFyYBVjlPSip89Li-UM8U6AO0G29IyRStnR4v1ZNiox_zLOHeumvsn1FIOTbK8YKyBlcSpa6AVezchgOxsJ3N_vU9oxj3uYskFoy', desc: 'State-of-the-art technology park with innovation centers' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:py-40 bg-gradient-to-br from-blue-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Our Projects</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Showcasing our most iconic infrastructure achievements and transformative developments worldwide.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-gray-200 cursor-pointer">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <span className="text-yellow-300 font-semibold text-xs mb-2">{project.category} • {project.year}</span>
                  <h3 className="text-white text-2xl font-bold mb-1">{project.title}</h3>
                  <p className="text-white/70 text-sm mb-4">{project.city}</p>
                  <p className="text-white/60 text-sm">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { num: '250+', label: 'Projects Delivered' },
              { num: '42', label: 'Countries' },
              { num: '$15B+', label: 'Total Project Value' },
              { num: '850+', label: 'Team Members' },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-5xl font-bold text-blue-600 mb-2">{stat.num}</div>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Browse by Category</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { category: 'Residential', count: 48, icon: '🏘️' },
              { category: 'Commercial', count: 52, icon: '🏢' },
              { category: 'Industrial', count: 34, icon: '🏭' },
              { category: 'Infrastructure', count: 116, icon: '🌉' },
            ].map((cat, idx) => (
              <Link key={idx} href={`/projects?category=${cat.category.toLowerCase()}`} className="bg-white p-8 rounded-2xl border border-blue-100 hover:border-blue-600 hover:shadow-lg transition-all text-center group">
                <div className="text-5xl mb-4">{cat.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.category}</h3>
                <p className="text-gray-600">{cat.count} Projects</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Your Next Project</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Whether you need residential, commercial, or infrastructure solutions, we're ready to bring your vision to life.
          </p>
          <Link href="/contact" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all">
            GET IN TOUCH
          </Link>
        </div>
      </section>
    </>
  );
}
