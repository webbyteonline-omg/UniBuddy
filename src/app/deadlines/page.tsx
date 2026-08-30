"use client";

import { useState, useEffect, useTransition } from "react";
import { Plus, Trash2, Clock, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";
import { addDeadline, deleteDeadline } from "./actions";

export default function DeadlinesPage() {
  const [deadlines, setDeadlines] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [showAdd, setShowAdd] = useState(false);
  
  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState("");
  const [newDate, setNewDate] = useState("");

  const supabase = createClient();

  useEffect(() => {
    const fetchDeadlines = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from('deadlines').select('*').eq('user_id', user.id).order('due_date', { ascending: true });
        if (data) setDeadlines(data);
      }
      setIsLoading(false);
    };
    fetchDeadlines();
  }, []);

  const handleDelete = async (id: string) => {
    setDeadlines(deadlines.filter(d => d.id !== id));
    startTransition(async () => {
      await deleteDeadline(id);
    });
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate) return;
    
    startTransition(async () => {
      await addDeadline(newTitle, newSubject, newDate);
      setShowAdd(false);
      setNewTitle("");
      setNewSubject("");
      setNewDate("");
      
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from('deadlines').select('*').eq('user_id', user.id).order('due_date', { ascending: true });
        if (data) setDeadlines(data);
      }
    });
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const processedDeadlines = deadlines.map(d => {
    const due = new Date(d.due_date);
    due.setHours(0, 0, 0, 0);
    const diff = due.getTime() - today.getTime();
    const daysLeft = Math.ceil(diff / (1000 * 3600 * 24));
    
    return {
      ...d,
      isOverdue: daysLeft < 0,
      daysLeft,
      dueText: daysLeft < 0 ? 'Overdue' : daysLeft === 0 ? 'Today' : `In ${daysLeft} days`
    };
  });

  const upcoming = processedDeadlines.filter(d => !d.isOverdue).length;
  const overdue = processedDeadlines.filter(d => d.isOverdue).length;

  return (
    <div className="flex flex-col min-h-screen bg-surface-container pb-24">
      {/* Header */}
      <div className="flex justify-between items-center pt-12 px-6 mb-6">
        <h1 className="text-[28px] font-bold text-on-surface">Deadlines</h1>
      </div>

      <div className="px-5 space-y-5">
        
        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-high rounded-xl p-4 flex flex-col items-center justify-center border border-outline-variant shadow-sm">
            <span className="text-2xl font-bold text-primary mb-1">{upcoming}</span>
            <span className="text-[13px] font-medium text-on-surface-variant">Upcoming</span>
          </div>
          <div className="bg-surface-container-high rounded-xl p-4 flex flex-col items-center justify-center border border-outline-variant shadow-sm">
            <span className="text-2xl font-bold text-error mb-1">{overdue}</span>
            <span className="text-[13px] font-medium text-on-surface-variant">Overdue</span>
          </div>
        </div>

        {/* Add Button */}
        {!showAdd && (
          <button onClick={() => setShowAdd(true)} className="w-full bg-surface-container-high rounded-xl p-3 flex items-center gap-3 border border-outline-variant shadow-sm active:scale-95 transition-transform text-left">
            <div className="bg-primary rounded-lg p-2 text-on-primary shadow-sm">
              <Plus className="w-4 h-4" strokeWidth={3} />
            </div>
            <span className="text-[15px] text-on-surface font-medium">Add a new deadline...</span>
          </button>
        )}

        {/* Add Form */}
        {showAdd && (
          <form onSubmit={handleAdd} className="bg-surface-container-high rounded-xl p-4 border border-outline-variant shadow-sm space-y-3">
            <input required type="text" placeholder="Title (e.g. OS Project)" value={newTitle} onChange={e => setNewTitle(e.target.value)} className="w-full bg-surface-container border border-outline-variant rounded-lg p-2.5 text-sm focus:outline-primary" />
            <div className="flex gap-2">
              <input type="text" placeholder="Subject (Optional)" value={newSubject} onChange={e => setNewSubject(e.target.value)} className="flex-1 bg-surface-container border border-outline-variant rounded-lg p-2.5 text-sm focus:outline-primary" />
              <input required type="date" value={newDate} onChange={e => setNewDate(e.target.value)} className="flex-1 bg-surface-container border border-outline-variant rounded-lg p-2.5 text-sm focus:outline-primary" />
            </div>
            <div className="flex gap-2 pt-2">
              <button type="button" onClick={() => setShowAdd(false)} className="flex-1 p-2 rounded-lg bg-surface-container font-medium text-sm">Cancel</button>
              <button type="submit" disabled={isPending} className="flex-1 p-2 rounded-lg bg-primary text-on-primary font-medium text-sm">Save</button>
            </div>
          </form>
        )}

        {/* List */}
        <div className="space-y-4 mt-2">
          {isLoading ? (
            <div className="flex justify-center mt-10"><div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div></div>
          ) : processedDeadlines.length === 0 && !showAdd ? (
            <div className="text-center text-on-surface-variant mt-10">No deadlines. Relax!</div>
          ) : (
            processedDeadlines.map((deadline) => (
              <div key={deadline.id} className="relative bg-surface-container-high rounded-xl shadow-sm border border-outline-variant overflow-hidden">
                {/* Overdue Left Border Indicator */}
                {deadline.isOverdue && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-error" />
                )}
                
                <div className="p-4 flex gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-on-surface text-[17px]">{deadline.title}</h3>
                      {deadline.isOverdue ? (
                        <span className="bg-error-container text-on-error-container text-[10px] font-bold px-2 py-1 rounded">OVERDUE</span>
                      ) : (
                        <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">{deadline.dueText}</span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between mt-1.5">
                      <div className="flex items-center gap-3">
                        {deadline.subject && (
                          <span className="bg-surface-container text-on-surface-variant text-[11px] font-semibold px-2 py-1 rounded">
                            {deadline.subject}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-[13px] text-on-surface-variant font-medium">
                          {deadline.isOverdue ? (
                            <><AlertTriangle className="w-3.5 h-3.5 text-error" /> {new Date(deadline.due_date).toLocaleDateString()}</>
                          ) : (
                            <><Clock className="w-3.5 h-3.5" /> {new Date(deadline.due_date).toLocaleDateString()}</>
                          )}
                        </span>
                      </div>
                      <button onClick={() => handleDelete(deadline.id)} className="text-error opacity-70 hover:opacity-100 p-1">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
