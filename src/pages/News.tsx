import React from "react";
import Section from "../components/Section";
import { Card } from "../components/Card";
import { ICONS } from "../constants";

export default function News() {
  const news = [
    {
      title: "Annual Hackathon 2026: Registration Now Open",
      date: "March 15, 2026",
      category: "Event",
      excerpt: "Join the most anticipated tech event of the year. Compete for prizes and showcase your coding skills.",
      image: "https://picsum.photos/seed/news1/600/400"
    },
    {
      title: "Department Receives New High-Performance Servers",
      date: "March 10, 2026",
      category: "News",
      excerpt: "The Federal Government has donated 10 new high-performance servers to boost our research capabilities.",
      image: "https://picsum.photos/seed/news2/600/400"
    },
    {
      title: "Guest Lecture: The Future of AI in Nigeria",
      date: "March 05, 2026",
      category: "Announcement",
      excerpt: "Join us this Friday as Dr. Segun Adeleke discusses the impact of AI on the Nigerian economy.",
      image: "https://picsum.photos/seed/news3/600/400"
    },
    {
      title: "Student Spotlight: Chinedu Wins National Coding Competition",
      date: "February 28, 2026",
      category: "News",
      excerpt: "Our very own Chinedu Okoro has emerged winner of the National Inter-Polytechnic Coding Challenge.",
      image: "https://picsum.photos/seed/news4/600/400"
    },
    {
      title: "New Curriculum Updates for HND II Students",
      date: "February 20, 2026",
      category: "Announcement",
      excerpt: "The department has introduced new modules in Cloud Computing and Blockchain Technology.",
      image: "https://picsum.photos/seed/news5/600/400"
    },
    {
      title: "Alumni Meetup: Lagos Chapter 2026",
      date: "February 15, 2026",
      category: "Event",
      excerpt: "Connecting our graduates in the Lagos tech ecosystem for networking and mentorship.",
      image: "https://picsum.photos/seed/news6/600/400"
    }
  ];

  return (
    <div className="pt-12">
      <Section title="News & Events" subtitle="Stay in the Loop" centered className="bg-slate-50 dark:bg-slate-950">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, idx) => (
            <Card key={idx} className="group">
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-md text-blue-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <p className="text-xs text-slate-400 mb-2 font-medium">{item.date}</p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {item.excerpt}
                </p>
                <button className="text-sm font-bold text-blue-600 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                  Read Full Story <ICONS.ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Newsletter */}
      <Section centered>
        <div className="bg-blue-900 dark:bg-blue-700 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Subscribe to our Newsletter</h3>
            <p className="opacity-80 max-w-xl mx-auto mb-10">Get the latest news, event updates, and academic announcements directly in your inbox.</p>
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-grow bg-white/10 border border-white/20 rounded-full px-6 py-4 outline-none focus:bg-white/20 transition-all text-white placeholder:text-white/50"
              />
              <button className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-all shrink-0">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </Section>
    </div>
  );
}
