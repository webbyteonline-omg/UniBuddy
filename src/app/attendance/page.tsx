"use client";

import { useState } from "react";
import { format, subDays, addDays } from "date-fns";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Subject = {
  id: string;
  name: string;
  percent: string;
  time: string;
  status: "present" | "absent" | null;
  future?: boolean;
};

// Mock Data
const MOCK_SUBJECTS: Subject[] = [
  { id: "1", name: "Mathematics", percent: "85%", time: "09:00 AM - 10:30 AM", status: "present" },
  { id: "2", name: "Operating Systems", percent: "92%", time: "11:00 AM - 12:30 PM", status: null },
  { id: "3", name: "Computer Networks", percent: "71%", time: "01:30 PM - 03:00 PM", status: null },
  { id: "4", name: "Database Systems", percent: "88%", time: "03:30 PM - 05:00 PM", status: null, future: true },
];

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [subjects, setSubjects] = useState(MOCK_SUBJECTS);

  const markStatus = (id: string, status: "present" | "absent") => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, status } : s));
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F6FB] pb-24">
      {/* Header */}
      <div className="flex justify-between items-center pt-12 px-6 mb-4">
        <h1 className="text-2xl font-semibold text-slate-900">Attendance</h1>
      </div>

      {/* Date Picker Pill */}
      <div className="flex justify-center mb-6 px-5">
        <div className="bg-[#E6ECF5] rounded-full px-5 py-2.5 flex items-center gap-3 shadow-sm border border-white/50">
          <CalendarIcon className="w-4 h-4 text-slate-700" />
          <span className="text-[15px] font-medium text-slate-800">
            {format(selectedDate, "MMM d")} <span className="text-slate-500 font-normal ml-1">Today</span>
          </span>
          <button className="ml-2 text-slate-400">
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Subjects List */}
      <div className="px-5 space-y-4">
        {subjects.map((subject) => (
          <div 
            key={subject.id} 
            className={cn(
              "bg-white rounded-xl p-4 shadow-sm transition-all relative overflow-hidden border",
              subject.status === "present" ? "border-[#0B7A51]" : "border-slate-200"
            )}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-slate-900 text-[17px]">{subject.name}</h3>
                <p className="text-[13px] text-slate-500 mt-0.5">{subject.time}</p>
              </div>
              <span className={cn(
                "text-xl font-bold",
                subject.percent.startsWith("7") ? "text-rose-600" : "text-[#0B7A51]"
              )}>
                {subject.percent}
              </span>
            </div>

            {subject.future ? (
              <div className="text-center py-2 text-[13px] text-slate-400 font-medium">
                Class hasn't started yet
              </div>
            ) : (
              <div className="flex gap-3 mt-2">
                <button
                  onClick={() => markStatus(subject.id, "absent")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all border",
                    subject.status === "absent" 
                      ? "bg-slate-100 border-slate-200 text-slate-800" 
                      : "bg-[#F4F6FB] border-transparent text-slate-600 hover:bg-slate-100"
                  )}
                >
                  ABSENT
                </button>
                
                <button
                  onClick={() => markStatus(subject.id, "present")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all border",
                    subject.status === "present" 
                      ? "bg-[#0B7A51] border-[#0B7A51] text-white shadow-sm shadow-[#0B7A51]/20" 
                      : "bg-[#F4F6FB] border-transparent text-slate-600 hover:bg-slate-100"
                  )}
                >
                  {subject.status === "present" && <Check className="w-4 h-4" />}
                  PRESENT
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
