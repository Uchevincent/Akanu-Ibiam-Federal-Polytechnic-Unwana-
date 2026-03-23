import React from "react";
import Section from "../components/Section";
import { Card } from "../components/Card";
import { ICONS } from "../constants";
import { motion } from "motion/react";

export default function About() {
  return (
    <div className="pt-12">
      <Section title="About the Department" subtitle="Our Legacy" centered className="bg-slate-50 dark:bg-slate-950">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-slate-900">
              <img 
                src="https://picsum.photos/seed/poly-campus/800/600" 
                alt="Polytechnic Campus" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-blue-900 text-white p-8 rounded-3xl shadow-2xl max-w-xs hidden md:block">
              <p className="text-3xl font-bold mb-2">1981</p>
              <p className="text-sm opacity-80">The year the Polytechnic was established, with Computer Science as a pioneering department.</p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">A Tradition of Excellence</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              The Department of Computer Science at Akanu Ibiam Federal Polytechnic, Unwana, is one of the most prestigious technical departments in Nigeria. Established to bridge the gap in technological expertise, we have consistently produced top-tier graduates who excel in various sectors of the global economy.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Our curriculum is designed to meet the dynamic needs of the industry, combining rigorous theoretical foundations with extensive practical experience in our state-of-the-art laboratories.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-4">
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg text-blue-600 dark:text-blue-400"><ICONS.Award className="w-5 h-5" /></div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">Accredited</p>
                  <p className="text-xs text-slate-500">Full NBTE Accreditation</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg text-blue-600 dark:text-blue-400"><ICONS.Users className="w-5 h-5" /></div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">Expert Faculty</p>
                  <p className="text-xs text-slate-500">Industry-leading Lecturers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section className="bg-white dark:bg-slate-950">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-10 border-t-4 border-t-blue-600">
            <div className="bg-blue-50 dark:bg-blue-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-blue-600 dark:text-blue-400">
              <ICONS.Globe className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Our Vision</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              To be a leading center of excellence in computer science education and research, producing globally competitive professionals who drive technological innovation.
            </p>
          </Card>
          <Card className="p-10 border-t-4 border-t-blue-600">
            <div className="bg-blue-50 dark:bg-blue-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-blue-600 dark:text-blue-400">
              <ICONS.GraduationCap className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Our Mission</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              To provide high-quality technical education through modern pedagogical methods, fostering creativity, critical thinking, and professional ethics in our students.
            </p>
          </Card>
          <Card className="p-10 border-t-4 border-t-blue-600">
            <div className="bg-blue-50 dark:bg-blue-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-blue-600 dark:text-blue-400">
              <ICONS.Award className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Core Values</h3>
            <ul className="text-slate-600 dark:text-slate-400 text-sm space-y-2">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-600" /> Integrity & Professionalism</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-600" /> Innovation & Creativity</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-600" /> Academic Excellence</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-600" /> Student-Centered Learning</li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* HOD Profile */}
      <Section title="Departmental Leadership" subtitle="Meet the HOD" className="bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden shadow-xl flex flex-col md:flex-row items-center">
          <div className="w-full md:w-2/5 aspect-square md:aspect-auto md:h-full">
            <img 
              src="https://i.pravatar.cc/500?u=hod" 
              alt="HOD" 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full md:w-3/5 p-12 md:p-16">
            <span className="text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-4 block">Head of Department</span>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Dr. Emmanuel N. Okoro</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 italic">PhD in Computer Science, MSc, BSc, MNCS, MCPN</p>
            <div className="w-12 h-1 bg-blue-600 mb-8" />
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-8">
              "Welcome to the Department of Computer Science. Our goal is to equip you with the skills and mindset needed to thrive in the digital age. We are committed to your success and look forward to seeing you innovate and lead in the tech world."
            </p>
            <div className="flex gap-4">
              <button className="bg-slate-100 dark:bg-slate-800 p-3 rounded-full hover:bg-blue-600 hover:text-white transition-all"><ICONS.Twitter className="w-5 h-5" /></button>
              <button className="bg-slate-100 dark:bg-slate-800 p-3 rounded-full hover:bg-blue-600 hover:text-white transition-all"><ICONS.Linkedin className="w-5 h-5" /></button>
              <button className="bg-slate-100 dark:bg-slate-800 p-3 rounded-full hover:bg-blue-600 hover:text-white transition-all"><ICONS.Mail className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      </Section>

      {/* Accreditation */}
      <Section title="Accreditation & Recognition" subtitle="Quality Assured" centered>
        <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex flex-col items-center gap-4">
            <div className="w-24 h-24 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center font-bold text-xl">NBTE</div>
            <p className="text-xs font-bold uppercase tracking-widest">NBTE Accredited</p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="w-24 h-24 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center font-bold text-xl">NCS</div>
            <p className="text-xs font-bold uppercase tracking-widest">NCS Member</p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="w-24 h-24 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center font-bold text-xl">CPN</div>
            <p className="text-xs font-bold uppercase tracking-widest">CPN Certified</p>
          </div>
        </div>
      </Section>
    </div>
  );
}
