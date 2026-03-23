import React from "react";
import Section from "../components/Section";
import { Card } from "../components/Card";
import { ICONS } from "../constants";

export default function Resources() {
  const resourceCategories = [
    {
      title: "Lecture Materials",
      icon: ICONS.BookOpen,
      items: ["ND I Courseware", "ND II Courseware", "HND I Courseware", "HND II Courseware"]
    },
    {
      title: "Past Questions",
      icon: ICONS.FileText,
      items: ["2024 Exam Papers", "2023 Exam Papers", "2022 Exam Papers", "2021 Exam Papers"]
    },
    {
      title: "Project Resources",
      icon: ICONS.Cpu,
      items: ["Project Guidelines", "Documentation Template", "Sample Projects", "Topic Ideas"]
    },
    {
      title: "External Links",
      icon: ICONS.Globe,
      items: ["W3Schools", "MDN Web Docs", "Coursera", "GitHub Education"]
    }
  ];

  return (
    <div className="pt-12">
      <Section title="Learning Resources" subtitle="Empowering Your Studies" centered className="bg-slate-50 dark:bg-slate-950">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {resourceCategories.map((cat, idx) => (
            <Card key={idx} className="p-8">
              <div className="bg-blue-100 dark:bg-blue-900/50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
                <cat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{cat.title}</h3>
              <ul className="space-y-4">
                {cat.items.map((item, i) => (
                  <li key={i} className="flex items-center justify-between group cursor-pointer">
                    <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-600 transition-colors">{item}</span>
                    <ICONS.Download className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-colors" />
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* Project Topics */}
      <Section title="Suggested Project Topics" subtitle="Innovation Starters" className="bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto space-y-6">
          {[
            { area: "Web Development", topic: "Design and Implementation of a Cloud-Based Student Management System" },
            { area: "AI & ML", topic: "Development of an Automated Attendance System using Facial Recognition" },
            { area: "Cybersecurity", topic: "Implementation of a Secure Multi-Factor Authentication System for E-Voting" },
            { area: "Data Science", topic: "Predictive Analysis of Student Academic Performance using Machine Learning" },
            { area: "Mobile Apps", topic: "Design of a Campus Navigation App with Augmented Reality Features" }
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-1 block">{item.area}</span>
                <h4 className="font-bold text-slate-900 dark:text-white">{item.topic}</h4>
              </div>
              <button className="text-sm font-bold text-blue-600 flex items-center gap-2 hover:underline shrink-0">
                View Details <ICONS.ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* Library CTA */}
      <Section centered>
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center text-white">
          <ICONS.BookOpen className="w-16 h-16 mx-auto mb-8 opacity-50" />
          <h3 className="text-3xl font-bold mb-6">Visit the Departmental Library</h3>
          <p className="opacity-70 max-w-2xl mx-auto mb-10">
            Our physical library houses over 5,000 technical books, journals, and research papers. Open Monday to Friday, 8:00 AM - 4:00 PM.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-500 transition-all">
              Library Schedule
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
}
