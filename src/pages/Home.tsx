import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ICONS } from "../constants";
import Section from "../components/Section";
import { Card, ProgramCard } from "../components/Card";

export default function Home() {
  const stats = [
    { label: "Students", value: "1,200+", icon: ICONS.Users },
    { label: "Graduates", value: "5,000+", icon: ICONS.GraduationCap },
    { label: "Labs", value: "4", icon: ICONS.Monitor },
    { label: "Certifications", value: "15+", icon: ICONS.Award },
  ];

  const programs = [
    {
      title: "National Diploma (ND)",
      level: "ND",
      description: "A foundational program covering computer hardware, software development, and basic networking concepts.",
      icon: "Code" as const,
      path: "/programs"
    },
    {
      title: "Higher National Diploma (HND)",
      level: "HND",
      description: "Advanced study in systems analysis, database management, and professional software engineering practices.",
      icon: "Database" as const,
      path: "/programs"
    },
    {
      title: "Short Term Certifications",
      level: "Professional",
      description: "Industry-focused short courses in Web Development, Data Science, and Cybersecurity.",
      icon: "Award" as const,
      path: "/programs"
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 bg-slate-50 dark:bg-slate-950 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-900/5 dark:bg-blue-600/5 skew-x-12 transform origin-top-right -z-10" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10" />
        
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Empowering Tech Innovators
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-[1.1]">
              Building the Future <br />
              <span className="text-blue-600 dark:text-blue-400">One Code at a Time.</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-lg leading-relaxed">
              Join the Department of Computer Science at Akanu Ibiam Federal Polytechnic, Unwana. We provide world-class technical education to shape the next generation of digital leaders.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/admissions" 
                className="bg-blue-900 dark:bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-800 dark:hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/20 flex items-center gap-2 group"
              >
                Apply Now
                <ICONS.ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/programs" 
                className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 px-8 py-4 rounded-full font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
              >
                Explore Programs
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-slate-900">
              <img 
                src="https://picsum.photos/seed/tech-edu/800/600" 
                alt="Students in lab" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl z-20 hidden md:block border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-2 rounded-lg"><ICONS.Award className="text-green-600 w-6 h-6" /></div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Accreditation</p>
                  <p className="font-bold text-slate-900 dark:text-white">NBTE Certified</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-blue-900 text-white p-6 rounded-2xl shadow-xl z-20 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-2 rounded-lg"><ICONS.Users className="text-white w-6 h-6" /></div>
                <div>
                  <p className="text-xs font-bold text-white/60 uppercase">Community</p>
                  <p className="font-bold">1,200+ Students</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <Section className="bg-white dark:bg-slate-950 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                <stat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Programs Section */}
      <Section 
        title="Our Academic Programs" 
        subtitle="Excellence in Learning"
        centered
        className="bg-slate-50 dark:bg-slate-900/50"
      >
        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <ProgramCard {...program} />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section title="What Our Students Say" subtitle="Success Stories" centered>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "Chinedu Okoro",
              role: "ND II Student",
              text: "The practical approach to learning here is amazing. I've built real-world apps within my first year.",
              image: "https://i.pravatar.cc/150?u=chinedu"
            },
            {
              name: "Amaka Eze",
              role: "HND Graduate",
              text: "The lecturers are mentors. They don't just teach; they guide you towards a successful tech career.",
              image: "https://i.pravatar.cc/150?u=amaka"
            },
            {
              name: "Ibrahim Musa",
              role: "Software Engineer @ TechHub",
              text: "AIB Poly gave me the foundation I needed to compete globally in the software industry.",
              image: "https://i.pravatar.cc/150?u=ibrahim"
            }
          ].map((t, idx) => (
            <Card key={idx} className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full border-2 border-blue-100" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t.name}</h4>
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-bold uppercase">{t.role}</p>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-400 italic text-sm leading-relaxed">
                "{t.text}"
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* News Preview */}
      <Section title="Latest from the Department" subtitle="Stay Updated" className="bg-slate-50 dark:bg-slate-900/50">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Annual Hackathon 2026",
              date: "March 15, 2026",
              category: "Event",
              image: "https://picsum.photos/seed/hack/400/250"
            },
            {
              title: "New Cloud Computing Lab",
              date: "March 10, 2026",
              category: "News",
              image: "https://picsum.photos/seed/lab/400/250"
            },
            {
              title: "Guest Lecture: AI in Africa",
              date: "March 05, 2026",
              category: "Announcement",
              image: "https://picsum.photos/seed/ai/400/250"
            }
          ].map((news, idx) => (
            <Card key={idx} className="group">
              <div className="aspect-video overflow-hidden">
                <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 px-2 py-1 rounded">
                    {news.category}
                  </span>
                  <span className="text-xs text-slate-400">{news.date}</span>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 transition-colors">
                  {news.title}
                </h3>
                <Link to="/news" className="text-sm font-bold flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-colors">
                  Read More <ICONS.ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-blue-900 dark:bg-blue-700 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <ICONS.Code className="absolute top-10 left-10 w-24 h-24 rotate-12" />
              <ICONS.Database className="absolute bottom-10 right-10 w-24 h-24 -rotate-12" />
              <ICONS.Globe className="absolute top-1/2 left-1/4 w-16 h-16" />
            </div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to start your tech journey?</h2>
              <p className="text-blue-100 mb-10 text-lg opacity-90">
                Join thousands of students who have transformed their lives through our world-class Computer Science programs.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/admissions" className="bg-white text-blue-900 px-10 py-4 rounded-full font-bold hover:bg-blue-50 transition-all shadow-lg">
                  Apply Today
                </Link>
                <Link to="/contact" className="bg-transparent border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
                  Contact Admissions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
