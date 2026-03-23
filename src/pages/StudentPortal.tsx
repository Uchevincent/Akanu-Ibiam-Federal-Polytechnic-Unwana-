import React, { useState } from "react";
import { ICONS } from "../constants";
import { Card } from "../components/Card";
import Section from "../components/Section";
import { cn } from "../lib/utils";

export default function StudentPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
        <Card className="w-full max-w-md p-10 shadow-2xl">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-blue-900 p-3 rounded-2xl mb-4">
              <ICONS.Monitor className="text-white w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Student Portal</h2>
            <p className="text-sm text-slate-500">Access your academic dashboard</p>
          </div>
          
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Registration Number</label>
              <div className="relative">
                <ICONS.Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="e.g. 2024/ND/CS/001" 
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Password</label>
              <div className="relative">
                <ICONS.X className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                />
              </div>
            </div>
            <button className="w-full bg-blue-900 dark:bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-800 dark:hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20">
              Login to Dashboard
            </button>
          </form>
          
          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col items-center gap-4">
            <a href="#" className="text-sm text-blue-600 font-bold hover:underline">Forgot Password?</a>
            <p className="text-xs text-slate-400">New student? <a href="#" className="text-blue-600 font-bold hover:underline">Register here</a></p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="pt-12 bg-slate-50 dark:bg-slate-950 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome back, Chinedu!</h1>
            <p className="text-slate-500">ND II | Computer Science | 2024/ND/CS/124</p>
          </div>
          <div className="flex gap-4">
            <button className="bg-white dark:bg-slate-900 p-3 rounded-full relative border border-slate-200 dark:border-slate-800">
              <ICONS.Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-slate-900" />
            </button>
            <button 
              onClick={() => setIsLoggedIn(false)}
              className="bg-red-50 text-red-600 px-6 py-3 rounded-xl font-bold text-sm hover:bg-red-100 transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "GPA", value: "3.85", icon: ICONS.Award, color: "text-blue-600" },
                { label: "Courses", value: "8", icon: ICONS.BookOpen, color: "text-green-600" },
                { label: "Attendance", value: "92%", icon: ICONS.Users, color: "text-orange-600" },
                { label: "Tasks", value: "3", icon: ICONS.Calendar, color: "text-purple-600" },
              ].map((stat, idx) => (
                <Card key={idx} className="p-6">
                  <stat.icon className={cn("w-6 h-6 mb-4", stat.color)} />
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{stat.label}</p>
                </Card>
              ))}
            </div>

            {/* Courses */}
            <Card className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Current Courses</h3>
                <button className="text-sm text-blue-600 font-bold">View All</button>
              </div>
              <div className="space-y-4">
                {[
                  { name: "COM 211: Computer Programming", progress: 85, code: "C++" },
                  { name: "COM 212: Data Structures", progress: 60, code: "Algorithms" },
                  { name: "COM 213: Operating Systems", progress: 40, code: "OS" },
                ].map((course, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-bold text-sm">{course.name}</h4>
                      <span className="text-xs font-bold text-blue-600">{course.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600" style={{ width: `${course.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <Card className="p-8 bg-blue-900 text-white">
              <h3 className="text-xl font-bold mb-6">Announcements</h3>
              <div className="space-y-6">
                {[
                  { title: "Exam Timetable Out", date: "2 days ago" },
                  { title: "Hackathon Registration", date: "5 days ago" },
                  { title: "Lab Maintenance", date: "1 week ago" },
                ].map((ann, idx) => (
                  <div key={idx} className="border-l-2 border-white/20 pl-4">
                    <h4 className="font-bold text-sm mb-1">{ann.title}</h4>
                    <p className="text-xs opacity-60">{ann.date}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Upcoming Events</h3>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-xl text-blue-600">
                  <ICONS.Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Tech Seminar</h4>
                  <p className="text-xs text-slate-400">March 25, 2026</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
