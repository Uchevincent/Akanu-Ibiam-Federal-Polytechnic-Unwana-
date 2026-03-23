import React from "react";
import Section from "../components/Section";
import { Card } from "../components/Card";
import { ICONS } from "../constants";

export default function Admissions() {
  const requirements = [
    {
      title: "National Diploma (ND)",
      items: [
        "Minimum of 5 O'Level credits including English, Mathematics, Physics, and any other two science subjects.",
        "A valid JAMB score meeting the departmental cut-off mark.",
        "Successful completion of the Polytechnic's Post-UTME screening.",
        "Evidence of O'Level result upload on JAMB CAPS."
      ]
    },
    {
      title: "Higher National Diploma (HND)",
      items: [
        "A National Diploma (ND) in Computer Science with at least Lower Credit.",
        "Evidence of one year post-ND Industrial Training (IT) experience.",
        "Candidates with Pass grade must have two years post-ND IT experience.",
        "Academic transcripts from previous institution (for non-AIB Poly graduates)."
      ]
    }
  ];

  const steps = [
    { title: "Check Eligibility", desc: "Ensure you meet the O'Level and JAMB requirements for your chosen program." },
    { title: "Purchase Form", desc: "Visit the Polytechnic's portal to generate an RRR and pay for the application form." },
    { title: "Online Application", desc: "Complete the application form with accurate details and upload required documents." },
    { title: "Screening", desc: "Attend the scheduled screening exercise (Post-UTME or HND interview)." },
    { title: "Admission List", desc: "Check the portal for admission status and accept offer on JAMB CAPS (for ND)." },
    { title: "Registration", desc: "Proceed with physical clearance, fee payment, and course registration." }
  ];

  return (
    <div className="pt-12">
      <Section title="Admissions" subtitle="Join Our Community" centered className="bg-slate-50 dark:bg-slate-950">
        <div className="grid lg:grid-cols-2 gap-12">
          {requirements.map((req, idx) => (
            <Card key={idx} className="p-10">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                  <ICONS.GraduationCap className="w-6 h-6" />
                </div>
                {req.title} Requirements
              </h3>
              <ul className="space-y-4">
                {req.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    <ICONS.ChevronRight className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* Application Process */}
      <Section title="Application Process" subtitle="Step-by-Step Guide" centered>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 dark:bg-slate-800 -z-10" />
          
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm group-hover:shadow-xl transition-all h-full">
                <div className="w-12 h-12 bg-blue-900 text-white rounded-2xl flex items-center justify-center font-bold text-xl mb-6 shadow-lg shadow-blue-900/20">
                  {idx + 1}
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{step.title}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQs */}
      <Section title="Frequently Asked Questions" subtitle="Quick Answers" className="bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { q: "What is the cut-off mark for Computer Science?", a: "The cut-off mark varies yearly but generally ranges between 140-160 for ND programs." },
            { q: "Can I apply with a 'Pass' in ND?", a: "Yes, but you must have at least two years of post-ND Industrial Training experience." },
            { q: "Are there evening or part-time programs?", a: "Currently, we offer full-time ND and HND programs. Check the general polytechnic portal for part-time options." },
            { q: "How much is the application form?", a: "The application fee is usually around ₦2,000 - ₦5,000, excluding bank charges." }
          ].map((faq, idx) => (
            <details key={idx} className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <summary className="p-6 font-bold text-slate-900 dark:text-white cursor-pointer flex justify-between items-center list-none">
                {faq.q}
                <ICONS.ChevronRight className="w-5 h-5 group-open:rotate-90 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </Section>

      {/* Download Section */}
      <Section centered>
        <div className="bg-blue-600 rounded-[3rem] p-12 text-white flex flex-col items-center gap-8">
          <ICONS.Download className="w-16 h-16 opacity-50" />
          <h3 className="text-3xl font-bold">Download Admission Brochure</h3>
          <p className="opacity-80 max-w-xl text-center">Get all the details about our programs, fees, and campus life in one comprehensive PDF guide.</p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold hover:bg-blue-50 transition-all flex items-center gap-2">
            Download PDF <ICONS.FileText className="w-5 h-5" />
          </button>
        </div>
      </Section>
    </div>
  );
}
