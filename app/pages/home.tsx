'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Home() {
  const [countersAnimated, setCountersAnimated] = useState(false);
  const [counts, setCounts] = useState({ projects: 0, clients: 0, cities: 0, staff: 0 });

  useEffect(() => {
    const observerTarget = document.getElementById('counter-section');
    if (!observerTarget) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !countersAnimated) {
          animateCounters();
          setCountersAnimated(true);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(observerTarget);
    return () => observer.unobserve(observerTarget);
  }, [countersAnimated]);

  const animateCounters = () => {
    const targets = { projects: 250, clients: 112, cities: 42, staff: 850 };
    const duration = 2000;
    const steps = 60;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setCounts({
        projects: Math.floor(targets.projects * progress),
        clients: Math.floor(targets.clients * progress),
        cities: Math.floor(targets.cities * progress),
        staff: Math.floor(targets.staff * progress),
      });

      if (currentStep >= steps) {
        setCounts(targets);
        clearInterval(interval);
      }
    }, duration / steps);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-14 bg-gradient-to-br from-blue-50 to-gray-100 overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-grid" style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(67, 96, 109, 0.05) 25%, rgba(67, 96, 109, 0.05) 26%, transparent 27%, transparent 74%, rgba(67, 96, 109, 0.05) 75%, rgba(67, 96, 109, 0.05) 76%, transparent 77%, transparent)', backgroundSize: '40px 40px' }}></div>
        <div className="max-w-6xl mx-auto px-6 py-2 md:px-8 md:py-4 grid md:grid-cols-2 gap-10 items-center relative z-10">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Building the Future with <span className="text-blue-600">Precision</span> & Excellence
            </h1>
            <p className="text-lg text-gray-600 max-w-lg">
              We redefine global infrastructure through innovative engineering, sustainable practices, and architectural integrity that stands the test of time.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/contact" className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all">
                REQUEST CONSULTATION
              </Link>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="w-full aspect-[4/4] rounded-3xl overflow-hidden shadow-2xl bg-gray-300">
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80"
                alt="Modern architecture"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="counter-section" className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 md:px-16 grid lg:grid-cols-2 gap-16 items-center">

          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-semibold text-blue-600">
              WHO WE ARE
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              Founded on the principles of structural integrity and aesthetic mastery,
              Virandhai Compass has spent nearly two decades transforming skylines.
              Our approach blends traditional craftsmanship with cutting-edge
              computational design to deliver projects that are as functional as they
              are iconic.
            </p>

            <div className="h-1 w-24 bg-orange-600 rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 gap-6">

            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-blue-50 p-8 border border-blue-100 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-600"></div>

              <div className="text-5xl font-bold text-blue-600 mb-3">
                {counts.projects}
              </div>

              <div className="text-sm font-semibold tracking-widest text-gray-600 uppercase">
                Global Projects
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-orange-50 p-8 border border-orange-100 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300">
              <div className="absolute top-0 left-0 w-full h-1 bg-orange-500"></div>

              <div className="text-5xl font-bold text-orange-600 mb-3">
                {counts.clients}
              </div>

              <div className="text-sm font-semibold tracking-widest text-gray-600 uppercase">
                Premium Clients
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-orange-50 p-8 border border-orange-100 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300">
              <div className="absolute top-0 left-0 w-full h-1 bg-orange-500"></div>

              <div className="text-5xl font-bold text-orange-600 mb-3">
                {counts.cities}
              </div>

              <div className="text-sm font-semibold tracking-widest text-gray-600 uppercase">
                Cities Reached
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-blue-50 p-8 border border-blue-100 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-600"></div>

              <div className="text-5xl font-bold text-blue-600 mb-3">
                {counts.staff}
              </div>

              <div className="text-sm font-semibold tracking-widest text-gray-600 uppercase">
                Elite Engineers
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-blue-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-10 md:px-24">

          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-4xl font-semibold text-blue-600">
              OUR CORE DISCIPLINES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              {
                title: "Residential",
                desc: "Ultra-luxury living spaces designed with sustainable materials.",
                img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
              },
              {
                title: "Commercial",
                desc: "High-performance corporate offices and retail hubs.",
                img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
              },
              {
                title: "Industrial",
                desc: "Heavy-duty manufacturing facilities and logistics centers.",
                img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
              },
              {
                title: "Infrastructure",
                desc: "Public works and transport systems that connect societies.",
                img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
              >
                {/* Image */}
                <div className="h-56 w-full overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-6 flex-1">
                    {service.desc}
                  </p>

                  <Link
                    href={`/services#${service.title.toLowerCase()}`}
                    className="text-blue-600 font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    LEARN MORE →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Projects */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between items-end mb-16 gap-2">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-semibold text-blue-600">Delivering Excellence</h2>
            </div>
            <Link href="/projects" className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-lg shadow-blue-600/20 transition-all duration-300">
              VIEW ALL PROJECTS
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'The Zenith Span', category: 'INFRASTRUCTURE', city: 'Copenhagen, Denmark', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCci30C1FtlwDw_c42_oRNak0R2cTMG_6m-HRZwnHEdtGfp6O-6c5Bg1ZWtH0-gF1jeSAbu5LMj2QaEikwQJqtlXZSgyCxFnNErWLz5r7XfKybqolI2QG03FB57NOXTAlyUHqAKTeoDjHiW-aVKdRloeq4LKikWCSYq2FNT4P5n7RNxZa3d2--1TdrzyaM9vCRfNa6IoPQEDGif9oml9Up6JX4wMfTh_3O0bFCriN_PpN_01RvWwFZ3jungUOZ7cok5SW3hRfKZeKW' },
              { title: 'Helix Gardens', category: 'RESIDENTIAL', city: 'Singapore, SG', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbnm_uNFK8-CJ38Fwa4vfesNmmhWDOQ6RkxorpnKPXglDDvLKg6TEwJoxe4ISYELjDJy28WpaJKUnxVlPCwKSHDsur-3ySzIjxKxlr7bAIhTWvK5l-kw4mjvtgrGxh4AUUTeEAXvsMUscqhW7qFKLI90xF02dp9Dly0C1LhotpQxyoQ82j3xYvBJ5e4TIuil86U80IOAapiXqhjfjvmRX6z7cBCuJXv6m09BrfGwTvuEaY1bf_uH_NYH1WwW7RvhT173-UO3w77y1N' },
              { title: 'Nexus HQ', category: 'COMMERCIAL', city: 'Austin, Texas', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSulxAQiMdzx7ce09ggbPhBP26bVCSb2HWPC1uZkvDhDmrIE3ZSsdKI_kGIljzQWcn1nr8RFPYxt2RRQd69A5degHN-5WjyMHRIYMpAHQDiIN_cpGCy34alKkhqxduGnrurm9ZgZmKEs1F9zowE1ML9Lop7rT5MGoxGnWA7aFGeFyYBVjlPSip89Li-UM8U6AO0G29IyRStnR4v1ZNiox_zLOHeumvsn1FIOTbK8YKyBlcSpa6AVezchgOxsJ3N_vU9oxj3uYskFoy' },
            ].map((project, idx) => (
              <div key={idx} className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-gray-200">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <span className="text-yellow-300 font-semibold text-xs mb-2">{project.category} • 2023</span>
                  <h4 className="text-white text-2xl font-bold mb-1">{project.title}</h4>
                  <p className="text-white/70 text-sm">{project.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process */}
      <section className="py-28 bg-gradient-to-br from-blue-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900">
              Our Precision Process
            </h2>
          </div>

          <div className="relative">
            {/* Timeline */}
            <div className="hidden lg:block absolute top-10 left-0 w-full h-1 bg-gradient-to-r from-blue-200 via-blue-500 to-blue-200 rounded-full"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10 relative z-10">
              {[
                { num: "01", title: "Planning", desc: "Deep feasibility studies and architectural visioning." },
                { num: "02", title: "Design", desc: "Advanced 3D modeling and material sourcing." },
                { num: "03", title: "Permitting", desc: "Navigating global regulations and approvals." },
                { num: "04", title: "Execution", desc: "Precision construction with excellence technology." },
                { num: "05", title: "Delivery", desc: "Final structural audits and client project delivery." },
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
                  <div
                    className={`relative flex items-center justify-center w-20 h-20 rounded-full text-xl font-bold shadow-lg border-4 transition-all duration-300 hover:scale-110 hover:shadow-2xl ${idx === 0
                      ? "bg-blue-600 border-blue-600 text-white"
                      : idx === 4
                        ? "bg-blue-700 border-blue-700 text-white"
                        : "bg-white border-blue-600 text-blue-600"
                      }`}
                  >
                    {step.num}
                    <span className="absolute inset-0 rounded-full border border-blue-300 scale-125 opacity-40"></span>
                  </div>
                  <h4 className="mt-8 text-xl font-bold text-gray-900">{step.title}</h4>
                  <p className="mt-3 max-w-[220px] text-md leading-6 text-gray-600"> {step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <h2 className="text-center text-5xl font-bold text-blue-600 mb-16">Partner Testimonials</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Elena Rodriguez', role: 'CEO, VANTAGE CORP', text: 'Virandhai Compass delivered our corporate headquarters ahead of schedule without compromising the architectural vision.' },
              { name: 'Markus Thorne', role: 'CHIEF ENGINEER, METRO TRANSIT', text: 'The engineering complexity was handled with absolute mastery. Their focus on sustainability is commendable.' },
              { name: 'Julian Aris', role: 'DIRECTOR, ARIS DEVELOPMENTS', text: 'From blueprint to handover, the level of precision and communication was unprecedented in our thirty years.' },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl shadow-xl">
                <div className="text-orange-600 mb-6 flex gap-1">
                  {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                </div>
                <p className="text-gray-700 mb-8 italic text-lg">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-xs font-semibold text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
