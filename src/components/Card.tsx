import React from "react";
import { Link } from "react-router-dom";
import { ICONS } from "../constants";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  key?: React.Key;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div 
      className={cn(
        "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden transition-all duration-300",
        hover && "hover:shadow-xl hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}

interface ProgramCardProps {
  title: string;
  level: string;
  description: string;
  icon: keyof typeof ICONS;
  path: string;
  key?: React.Key;
}

export function ProgramCard({ title, level, description, icon, path }: ProgramCardProps) {
  const Icon = ICONS[icon];
  return (
    <Card className="p-8 flex flex-col h-full">
      <div className="bg-blue-50 dark:bg-blue-900/30 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
        <Icon className="w-7 h-7" />
      </div>
      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-2">
        {level} Program
      </span>
      <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 flex-grow leading-relaxed">
        {description}
      </p>
      <Link 
        to={path} 
        className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-sm group"
      >
        Learn More
        <ICONS.ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </Card>
  );
}

interface StaffCardProps {
  name: string;
  role: string;
  image: string;
  qualification: string;
  key?: React.Key;
}

export function StaffCard({ name, role, image, qualification }: StaffCardProps) {
  return (
    <Card className="group">
      <div className="aspect-[4/5] overflow-hidden relative">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div className="flex gap-3">
            <button className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-blue-600 transition-colors"><ICONS.Twitter className="w-4 h-4" /></button>
            <button className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-blue-600 transition-colors"><ICONS.Linkedin className="w-4 h-4" /></button>
            <button className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-blue-600 transition-colors"><ICONS.Mail className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1">{name}</h3>
        <p className="text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">{role}</p>
        <p className="text-slate-500 dark:text-slate-400 text-xs italic">{qualification}</p>
      </div>
    </Card>
  );
}
