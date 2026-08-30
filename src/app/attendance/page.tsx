"use client";

import { useState, useEffect, useTransition } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";
import { markAttendance } from "./actions";

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [subjects, setSubjects] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const [
          { data: subjectsData },
          { data: logsData }
        ] = await Promise.all([
          supabase.from('subjects').select('*').eq('user_id', user.id),
          supabase.from('attendance_log').select('*').eq('user_id', user.id).eq('date', format(selectedDate, "yyyy-MM-dd"))
        ]);
        
        if (subjectsData) setSubjects(subjectsData);
        if (logsData) setLogs(logsData);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [selectedDate]);

  const handleMarkStatus = async (id: string, status: "present" | "absent") => {
    // Optimistic UI Update
    const dateStr = format(selectedDate, "yyyy-MM-dd");
    const existingLog = logs.find(l => l.subject_id === id);
    let oldStatus = existingLog?.status;
    
    if (existingLog) {
      setLogs(logs.map(l => l.subject_id === id ? { ...l, status } : l));
    } else {
      setLogs([...logs, { subject_id: id, status, date: dateStr }]);
    }
    
    // Update local subjects percent optimistically
    setSubjects(subjects.map(s => {
      if (s.id === id) {
        let newTotal = s.total_classes;
        let newAttended = s.classes_attended;
        if (!existingLog) {
          newTotal += 1;
          if (status === "present") newAttended += 1;
        } else {
          if (oldStatus === "present" && status === "absent") newAttended -= 1;
          if (oldStatus === "absent" && status === "present") newAttended += 1;
        }
        return { ...s, total_classes: newTotal, classes_attended: newAttended };
      }
      return s;
    }));

    startTransition(async () => {
      await markAttendance(id, dateStr, status);
    });
  };

  const getPercent = (attended: number, total: number) => {
    if (!total) return "0%";
    return Math.round((attended / total) * 100) + "%";
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface-container pb-24">
      {/* Header */}
      <div className="flex justify-between items-center pt-12 px-6 mb-4">
        <h1 className="text-[28px] font-bold text-on-surface">Attendance</h1>
      </div>

      {/* Date Picker Pill */}
      <div className="flex justify-center mb-6 px-5">
        <div className="bg-surface-container-high rounded-full px-5 py-2.5 flex items-center gap-3 shadow-sm border border-outline-variant">
          <CalendarIcon className="w-4 h-4 text-on-surface-variant" />
          <span className="text-[15px] font-medium text-on-surface">
            {format(selectedDate, "MMM d")} <span className="text-on-surface-variant font-normal ml-1">Today</span>
          </span>
          <button className="ml-2 text-on-surface-variant">
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Subjects List */}
      <div className="px-5 space-y-4">
        {isLoading ? (
          <div className="flex justify-center mt-10"><div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div></div>
        ) : subjects.length === 0 ? (
          <div className="text-center text-on-surface-variant mt-10">No subjects found. Please add subjects in Settings.</div>
        ) : (
          subjects.map((subject) => {
            const currentStatus = logs.find(l => l.subject_id === subject.id)?.status;
            const percentStr = getPercent(subject.classes_attended, subject.total_classes);
            const isDanger = subject.total_classes > 0 && (subject.classes_attended / subject.total_classes) < 0.75;
            
            return (
              <div 
                key={subject.id} 
                className={cn(
                  "bg-surface-container-high rounded-xl p-4 shadow-sm transition-all relative overflow-hidden border",
                  currentStatus === "present" ? "border-primary" : "border-outline-variant"
                )}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-on-surface text-[17px]">{subject.name}</h3>
                    <p className="text-[13px] text-on-surface-variant mt-0.5">{subject.time || "No time set"}</p>
                  </div>
                  <span className={cn(
                    "text-xl font-bold",
                    isDanger ? "text-error" : "text-primary"
                  )}>
                    {percentStr}
                  </span>
                </div>

                <div className="flex gap-3 mt-2">
                  <button
                    onClick={() => handleMarkStatus(subject.id, "absent")}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all border",
                      currentStatus === "absent" 
                        ? "bg-error-container border-error-container text-on-error-container" 
                        : "bg-surface-container border-transparent text-on-surface-variant hover:bg-surface-container-highest"
                    )}
                  >
                    ABSENT
                  </button>
                  
                  <button
                    onClick={() => handleMarkStatus(subject.id, "present")}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all border",
                      currentStatus === "present" 
                        ? "bg-primary border-primary text-on-primary shadow-sm shadow-primary/20" 
                        : "bg-surface-container border-transparent text-on-surface-variant hover:bg-surface-container-highest"
                    )}
                  >
                    {currentStatus === "present" && <Check className="w-4 h-4" />}
                    PRESENT
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
