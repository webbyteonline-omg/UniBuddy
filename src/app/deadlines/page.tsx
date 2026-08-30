"use client";

import { useState } from "react";
import { Plus, Check, Calendar, Clock, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data
const MOCK_DEADLINES = [
  { id: "1", title: "Network Lab", subject: "NETWORKS", due: "Yesterday", isOverdue: true, isDone: false },
  { id: "2", title: "OS Project", subject: "OS", due: "IN 2 DAYS", time: "11:59 PM", isOverdue: false, isDone: false },
  { id: "3", title: "DB Assignment", subject: "DBMS", due: "IN 5 DAYS", time: "10:00 AM", isOverdue: false, isDone: false },
];

export default function DeadlinesPage() {
  const [deadlines, setDeadlines] = useState(MOCK_DEADLINES);

  const toggleStatus = (id: string) => {
    setDeadlines(deadlines.map(d => d.id === id ? { ...d, isDone: !d.isDone } : d));
  };

  const upcoming = deadlines.filter(d => !d.isDone && !d.isOverdue).length;
  const overdue = deadlines.filter(d => !d.isDone && d.isOverdue).length;

  return (
    <div className="flex flex-col min-h-screen bg-[#F8F9FB] pb-24">
      {/* Header */}
      <div className="flex justify-between items-center pt-12 px-6 mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Deadlines</h1>
      </div>

      <div className="px-5 space-y-5">
        
        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#E6ECF5] rounded-xl p-4 flex flex-col items-center justify-center border border-white/50 shadow-sm">
            <span className="text-2xl font-bold text-[#0B7A51] mb-1">{upcoming}</span>
            <span className="text-[13px] font-medium text-slate-600">Upcoming</span>
          </div>
          <div className="bg-[#E6ECF5] rounded-xl p-4 flex flex-col items-center justify-center border border-white/50 shadow-sm">
            <span className="text-2xl font-bold text-rose-600 mb-1">{overdue}</span>
            <span className="text-[13px] font-medium text-slate-600">Overdue</span>
          </div>
        </div>

        {/* Add Button */}
        <button className="w-full bg-[#E6ECF5] rounded-xl p-3 flex items-center justify-between border border-white/50 shadow-sm active:scale-95 transition-transform text-left">
          <div className="flex items-center gap-3">
            <div className="bg-[#0B7A51] rounded-lg p-2 text-white shadow-sm">
              <Plus className="w-4 h-4" strokeWidth={3} />
            </div>
            <span className="text-[15px] text-slate-700 font-medium">Add a new deadline...</span>
          </div>
          <Calendar className="w-5 h-5 text-slate-500 mr-2" />
        </button>

        {/* List */}
        <div className="space-y-4 mt-2">
          {deadlines.filter(d => !d.isDone).map((deadline) => (
            <div key={deadline.id} className="relative bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              {/* Overdue Left Border Indicator */}
              {deadline.isOverdue && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-rose-700" />
              )}
              
              <div className="p-4 flex gap-4">
                <button 
                  onClick={() => toggleStatus(deadline.id)}
                  className="mt-1 w-[22px] h-[22px] rounded border-2 border-slate-300 flex items-center justify-center flex-shrink-0"
                >
                </button>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-slate-900 text-[17px]">{deadline.title}</h3>
                    {deadline.isOverdue ? (
                      <span className="bg-rose-700 text-white text-[10px] font-bold px-2 py-1 rounded">OVERDUE</span>
                    ) : (
                      <span className="bg-[#E6F4EA] text-[#0B7A51] text-[10px] font-bold px-2 py-1 rounded">{deadline.due}</span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 mt-1.5">
                    {deadline.subject && (
                      <span className="bg-[#E6ECF5] text-slate-700 text-[11px] font-semibold px-2 py-1 rounded">
                        {deadline.subject}
                      </span>
                    )}
                    
                    <span className="flex items-center gap-1 text-[13px] text-slate-600 font-medium">
                      {deadline.isOverdue ? (
                        <><AlertTriangle className="w-3.5 h-3.5 text-slate-500" /> {deadline.due}</>
                      ) : (
                        <><Clock className="w-3.5 h-3.5 text-slate-400" /> {deadline.time}</>
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
