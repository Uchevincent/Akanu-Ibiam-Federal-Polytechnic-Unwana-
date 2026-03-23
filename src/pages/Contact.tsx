import React from "react";
import Section from "../components/Section";
import { Card } from "../components/Card";
import { ICONS } from "../constants";

export default function Contact() {
  return (
    <div className="pt-12">
      <Section title="Contact Us" subtitle="Get in Touch" centered className="bg-slate-50 dark:bg-slate-950">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-xl text-blue-600 dark:text-blue-400">
                  <ICONS.MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Location</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Department of Computer Science, Akanu Ibiam Federal Polytechnic, Unwana, Ebonyi State, Nigeria.
                  </p>
                </div>
              </div>
            </Card>
            <Card className="p-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-xl text-blue-600 dark:text-blue-400">
                  <ICONS.Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Phone</h4>
                  <p className="text-sm text-slate-500">+234 800 123 4567</p>
                  <p className="text-sm text-slate-500">+234 800 987 6543</p>
                </div>
              </div>
            </Card>
            <Card className="p-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-xl text-blue-600 dark:text-blue-400">
                  <ICONS.Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Email</h4>
                  <p className="text-sm text-slate-500">info@aibpoly-cs.edu.ng</p>
                  <p className="text-sm text-slate-500">admissions@aibpoly-cs.edu.ng</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-10 h-full">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Send us a Message</h3>
              <form className="grid md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-4 px-6 outline-none focus:ring-2 focus:ring-blue-600 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-4 px-6 outline-none focus:ring-2 focus:ring-blue-600 transition-all" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Subject</label>
                  <select className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-4 px-6 outline-none focus:ring-2 focus:ring-blue-600 transition-all appearance-none">
                    <option>General Inquiry</option>
                    <option>Admission Support</option>
                    <option>Transcript Request</option>
                    <option>Partnership</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Message</label>
                  <textarea rows={5} placeholder="How can we help you?" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-4 px-6 outline-none focus:ring-2 focus:ring-blue-600 transition-all resize-none"></textarea>
                </div>
                <div className="md:col-span-2">
                  <button className="w-full md:w-fit bg-blue-900 dark:bg-blue-600 text-white px-12 py-4 rounded-xl font-bold hover:bg-blue-800 dark:hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20">
                    Send Message
                  </button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </Section>

      {/* Map Embed Placeholder */}
      <section className="h-[400px] w-full bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <ICONS.MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <p className="font-bold text-slate-500">Google Maps Embed Placeholder</p>
            <p className="text-sm text-slate-400">Akanu Ibiam Federal Polytechnic, Unwana</p>
          </div>
        </div>
        {/* Real iframe would go here */}
      </section>
    </div>
  );
}
