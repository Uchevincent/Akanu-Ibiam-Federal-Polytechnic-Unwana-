import React from "react";
import Section from "../components/Section";
import { StaffCard } from "../components/Card";

export default function Staff() {
  const staff = [
    {
      name: "Dr. Emmanuel N. Okoro",
      role: "Head of Department",
      qualification: "PhD Computer Science",
      image: "https://i.pravatar.cc/400?u=hod"
    },
    {
      name: "Engr. Sarah Ibrahim",
      role: "Senior Lecturer",
      qualification: "MSc Software Engineering",
      image: "https://i.pravatar.cc/400?u=sarah"
    },
    {
      name: "Mr. David Chinedu",
      role: "Lecturer I",
      qualification: "MSc Data Science",
      image: "https://i.pravatar.cc/400?u=david"
    },
    {
      name: "Mrs. Amaka Nwosu",
      role: "Lecturer II",
      qualification: "MSc Cybersecurity",
      image: "https://i.pravatar.cc/400?u=amaka"
    },
    {
      name: "Mr. John Musa",
      role: "Assistant Lecturer",
      qualification: "BSc Computer Science",
      image: "https://i.pravatar.cc/400?u=john"
    },
    {
      name: "Engr. Peter Obi",
      role: "Technologist",
      qualification: "HND Computer Engineering",
      image: "https://i.pravatar.cc/400?u=peter"
    }
  ];

  return (
    <div className="pt-12">
      <Section title="Our Faculty" subtitle="Expert Mentors" centered className="bg-slate-50 dark:bg-slate-950">
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-center mb-16">
          Meet the dedicated team of professionals committed to providing world-class technical education and mentorship to our students.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {staff.map((member, idx) => (
            <StaffCard key={idx} {...member} />
          ))}
        </div>
      </Section>

      {/* Non-Academic Staff */}
      <Section title="Support Staff" subtitle="The Backbone" centered>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: "Alice Udoh", role: "Admin Officer" },
            { name: "Bello Hassan", role: "Lab Assistant" },
            { name: "Grace Eyo", role: "Secretary" },
            { name: "Samuel Kalu", role: "IT Support" }
          ].map((s, idx) => (
            <div key={idx} className="text-center p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
              <h4 className="font-bold text-slate-900 dark:text-white">{s.name}</h4>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest mt-1">{s.role}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
