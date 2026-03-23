import React from "react";
import Section from "../components/Section";
import { Card } from "../components/Card";
import { ICONS } from "../constants";

export default function Projects() {
  const projects = [
    {
      title: "Smart Campus Portal",
      student: "Chinedu Okoro",
      year: "2025",
      category: "Web App",
      image: "https://picsum.photos/seed/p1/600/400"
    },
    {
      title: "AI Attendance System",
      student: "Amaka Eze",
      year: "2025",
      category: "AI/ML",
      image: "https://picsum.photos/seed/p2/600/400"
    },
    {
      title: "Secure E-Voting System",
      student: "Ibrahim Musa",
      year: "2024",
      category: "Cybersecurity",
      image: "https://picsum.photos/seed/p3/600/400"
    },
    {
      title: "Health Monitoring App",
      student: "Blessing Udoh",
      year: "2024",
      category: "Mobile App",
      image: "https://picsum.photos/seed/p4/600/400"
    },
    {
      title: "Inventory Management",
      student: "Samuel Kalu",
      year: "2023",
      category: "Software",
      image: "https://picsum.photos/seed/p5/600/400"
    },
    {
      title: "Cloud Storage Solution",
      student: "Grace Eyo",
      year: "2023",
      category: "Cloud",
      image: "https://picsum.photos/seed/p6/600/400"
    }
  ];

  return (
    <div className="pt-12">
      <Section title="Projects & Research" subtitle="Innovation in Action" centered className="bg-slate-50 dark:bg-slate-950">
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-center mb-16">
          Showcasing the exceptional work of our final year students and the ongoing research initiatives within the department.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <Card key={idx} className="group">
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{project.title}</h3>
                <div className="flex justify-between items-center text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <ICONS.Users className="w-4 h-4" />
                    <span>{project.student}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ICONS.Calendar className="w-4 h-4" />
                    <span>{project.year}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Research Areas */}
      <Section title="Research Areas" subtitle="Pushing Boundaries" className="bg-white dark:bg-slate-950">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="flex flex-col gap-8">
            {[
              { title: "Artificial Intelligence", desc: "Exploring machine learning models for local language translation and agricultural optimization." },
              { title: "Cybersecurity", desc: "Developing robust encryption methods and intrusion detection systems for financial institutions." },
              { title: "IoT & Smart Systems", desc: "Designing low-cost IoT solutions for campus energy management and security." }
            ].map((area, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-4 rounded-2xl text-blue-600 dark:text-blue-400 shrink-0 h-fit">
                  <ICONS.Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{area.title}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{area.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/research/800/800" 
                alt="Research" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-6 -left-6 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
              <p className="text-4xl font-bold text-blue-600">12+</p>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Published Papers</p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
