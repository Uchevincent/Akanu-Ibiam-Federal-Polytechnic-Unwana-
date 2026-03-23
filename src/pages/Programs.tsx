import React from "react";
import Section from "../components/Section";
import { Card } from "../components/Card";
import { ICONS } from "../constants";

export default function Programs() {
  const ndCourses = [
    "Introduction to Computing",
    "Computer Programming (C/C++)",
    "Digital Electronics",
    "Data Structures & Algorithms",
    "Web Development Basics",
    "Computer Hardware Maintenance",
    "Operating Systems",
    "Database Management Systems"
  ];

  const hndCourses = [
    "Advanced Java Programming",
    "Systems Analysis & Design",
    "Software Engineering",
    "Artificial Intelligence",
    "Computer Graphics & Animation",
    "Network Security",
    "Mobile App Development",
    "Research Methodology"
  ];

  return (
    <div className="pt-12">
      <Section title="Academic Programs" subtitle="Shape Your Future" centered className="bg-slate-50 dark:bg-slate-950">
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-center mb-12">
          We offer comprehensive National Diploma (ND) and Higher National Diploma (HND) programs designed to provide both theoretical knowledge and practical skills.
        </p>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* ND Program */}
          <Card className="p-12 border-l-8 border-l-blue-600">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-blue-100 dark:bg-blue-900/50 p-4 rounded-2xl text-blue-600 dark:text-blue-400">
                <ICONS.GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">National Diploma</h3>
                <p className="text-blue-600 dark:text-blue-400 font-bold text-sm">2 Years | Full-Time</p>
              </div>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              The ND program provides a solid foundation in computer science, focusing on the fundamentals of hardware, software, and networking.
            </p>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <ICONS.BookOpen className="w-5 h-5 text-blue-600" />
              Core Modules
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {ndCourses.map((course, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  {course}
                </div>
              ))}
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl">
              <h5 className="font-bold text-sm mb-3 text-slate-900 dark:text-white">Skills You'll Gain:</h5>
              <div className="flex flex-wrap gap-2">
                {["Coding", "Hardware Repair", "Networking", "Web Design", "Office Suite"].map(s => (
                  <span key={s} className="bg-white dark:bg-slate-900 px-3 py-1 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700">{s}</span>
                ))}
              </div>
            </div>
          </Card>

          {/* HND Program */}
          <Card className="p-12 border-l-8 border-l-blue-900">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-blue-900 p-4 rounded-2xl text-white">
                <ICONS.Award className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">Higher National Diploma</h3>
                <p className="text-blue-600 dark:text-blue-400 font-bold text-sm">2 Years | Full-Time</p>
              </div>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              The HND program is an advanced course for ND graduates, focusing on professional specialization, research, and high-level systems development.
            </p>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <ICONS.BookOpen className="w-5 h-5 text-blue-900" />
              Core Modules
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {hndCourses.map((course, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-900 shrink-0" />
                  {course}
                </div>
              ))}
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl">
              <h5 className="font-bold text-sm mb-3 text-slate-900 dark:text-white">Skills You'll Gain:</h5>
              <div className="flex flex-wrap gap-2">
                {["Software Engineering", "AI", "Cybersecurity", "Data Analysis", "Project Management"].map(s => (
                  <span key={s} className="bg-white dark:bg-slate-900 px-3 py-1 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700">{s}</span>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Career Opportunities */}
      <Section title="Career Opportunities" subtitle="Where our graduates go" centered>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[
            { title: "Software Developer", icon: ICONS.Code },
            { title: "Database Admin", icon: ICONS.Database },
            { title: "Network Engineer", icon: ICONS.Globe },
            { title: "Systems Analyst", icon: ICONS.Monitor },
            { title: "Cybersecurity Expert", icon: ICONS.Award },
            { title: "Web Developer", icon: ICONS.LayoutDashboard },
            { title: "IT Consultant", icon: ICONS.Users },
            { title: "Tech Entrepreneur", icon: ICONS.Cpu },
          ].map((job, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 hover:bg-blue-600 hover:text-white transition-all group">
              <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl mb-4 text-blue-600 dark:text-blue-400 group-hover:bg-white/20 group-hover:text-white transition-colors">
                <job.icon className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm">{job.title}</h4>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
