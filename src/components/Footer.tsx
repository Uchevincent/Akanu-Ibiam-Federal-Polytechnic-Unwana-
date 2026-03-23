import React from "react";
import { Link } from "react-router-dom";
import { ICONS } from "../constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <ICONS.Monitor className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white text-lg leading-tight tracking-tight">
                  AIB POLY
                </span>
                <span className="text-[10px] uppercase font-semibold tracking-widest opacity-70">
                  Computer Science
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed opacity-80">
              Empowering the next generation of technology leaders through excellence in education, research, and innovation at Akanu Ibiam Federal Polytechnic, Unwana.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-400 transition-colors"><ICONS.Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><ICONS.Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><ICONS.Linkedin className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><ICONS.Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Department</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors">Academic Programs</Link></li>
              <li><Link to="/admissions" className="hover:text-white transition-colors">Admission Requirements</Link></li>
              <li><Link to="/staff" className="hover:text-white transition-colors">Staff Directory</Link></li>
              <li><Link to="/news" className="hover:text-white transition-colors">News & Events</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-bold mb-6">Resources</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link to="/resources" className="hover:text-white transition-colors">Lecture Materials</Link></li>
              <li><Link to="/resources" className="hover:text-white transition-colors">Past Questions</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Project Topics</Link></li>
              <li><Link to="/portal" className="hover:text-white transition-colors">Student Portal</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Support Center</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6">Contact Us</h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex gap-3">
                <ICONS.MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                <span>Akanu Ibiam Federal Polytechnic, Unwana, Ebonyi State, Nigeria.</span>
              </li>
              <li className="flex gap-3">
                <ICONS.Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <span>+234 800 123 4567</span>
              </li>
              <li className="flex gap-3">
                <ICONS.Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <span>info@aibpoly-cs.edu.ng</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-60">
          <p>© {currentYear} Department of Computer Science, Akanu Ibiam Federal Polytechnic Unwana. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
