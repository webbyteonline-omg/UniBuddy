"use client";

import { useState, useEffect, useTransition } from "react";
import { ChevronRight, Calendar, Flag, Moon, Bell, LogOut, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { updateProfileSettings, addSubject } from "./actions";

export default function SettingsPage() {
  const [userEmail, setUserEmail] = useState("");
  const [midsemDate, setMidsemDate] = useState("");
  const [endsemDate, setEndsemDate] = useState("");
  const [subjects, setSubjects] = useState<any[]>([]);
  
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [newSubName, setNewSubName] = useState("");
  const [newSubTime, setNewSubTime] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserEmail(user.email || "");
        const [
          { data: profile },
          { data: subs }
        ] = await Promise.all([
          supabase.from('profile_settings').select('*').eq('user_id', user.id).single(),
          supabase.from('subjects').select('*').eq('user_id', user.id)
        ]);
        
        if (profile) {
          setMidsemDate(profile.midsem_date || "");
          setEndsemDate(profile.endsem_date || "");
        }
        if (subs) setSubjects(subs);
      }
      setIsLoading(false);
    };
    fetchData();
  }, []);

  const handleUpdateDates = async () => {
    startTransition(async () => {
      await updateProfileSettings(midsemDate, endsemDate);
      alert("Dates updated successfully!");
    });
  };

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubName) return;
    startTransition(async () => {
      await addSubject(newSubName, newSubTime);
      setShowSubjectModal(false);
      setNewSubName("");
      setNewSubTime("");
      
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from('subjects').select('*').eq('user_id', user.id);
        if (data) setSubjects(data);
      }
    });
  };

  const handleLogout = async () => {
    // We will use a form action or just redirect if we have a client component
    // But since this is a client component, we can import the logout action
    const { logout } = await import('@/app/login/actions');
    await logout();
  };

  if (isLoading) {
    return <div className="flex justify-center mt-20"><div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full"></div></div>;
  }

  const initial = userEmail ? userEmail.charAt(0).toUpperCase() : "U";

  return (
    <div className="flex flex-col min-h-screen bg-surface-container pb-24 relative">
      {/* Header */}
      <div className="flex justify-between items-center pt-12 px-6 mb-6">
        <h1 className="text-[28px] font-bold text-on-surface">Settings</h1>
      </div>

      <div className="px-5 space-y-6">
        
        {/* Profile Card */}
        <div className="bg-surface-container-high rounded-2xl p-4 flex items-center gap-4 border border-outline-variant shadow-sm">
          <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-on-primary font-bold text-xl">
            {initial}
          </div>
          <div>
            <h2 className="font-semibold text-on-surface text-[17px]">Student Account</h2>
            <p className="text-[13px] text-on-surface-variant mt-0.5">{userEmail}</p>
          </div>
        </div>

        {/* Academic Settings */}
        <div>
          <h3 className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mb-2 pl-2">Exam Dates</h3>
          <div className="bg-surface-container-high rounded-xl border border-outline-variant shadow-sm overflow-hidden p-4 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[15px] font-medium text-on-surface whitespace-nowrap">Midsem</span>
              <input type="date" value={midsemDate} onChange={e => setMidsemDate(e.target.value)} className="bg-surface-container border border-outline-variant rounded-lg p-2 text-sm text-on-surface w-full max-w-[150px]" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[15px] font-medium text-on-surface whitespace-nowrap">Endsem</span>
              <input type="date" value={endsemDate} onChange={e => setEndsemDate(e.target.value)} className="bg-surface-container border border-outline-variant rounded-lg p-2 text-sm text-on-surface w-full max-w-[150px]" />
            </div>
            <button onClick={handleUpdateDates} disabled={isPending} className="w-full bg-primary text-on-primary py-2.5 rounded-lg font-semibold text-[14px]">
              {isPending ? "Saving..." : "Save Dates"}
            </button>
          </div>
        </div>

        {/* Subjects Manager */}
        <div>
          <h3 className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mb-2 pl-2">Subjects</h3>
          <div className="bg-surface-container-high rounded-xl border border-outline-variant shadow-sm overflow-hidden p-4">
            <div className="space-y-2 mb-4">
              {subjects.map(sub => (
                <div key={sub.id} className="flex justify-between items-center bg-surface-container p-2.5 rounded-lg border border-outline-variant">
                  <span className="font-medium text-[14px] text-on-surface">{sub.name}</span>
                  <span className="text-[12px] text-on-surface-variant">{sub.time}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setShowSubjectModal(true)} className="w-full bg-secondary-container text-on-secondary-container py-2.5 rounded-lg font-semibold text-[14px] flex justify-center items-center gap-2">
              <Plus className="w-4 h-4" /> Add Subject
            </button>
          </div>
        </div>

        {/* Logout */}
        <button onClick={handleLogout} className="w-full bg-error-container rounded-xl p-4 flex items-center justify-center gap-2 text-[15px] text-on-error-container font-bold border border-error-container shadow-sm transition-transform active:scale-95 mt-4">
          <LogOut className="w-5 h-5" /> Log Out
        </button>

      </div>

      {/* Add Subject Modal */}
      {showSubjectModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm sm:items-center">
          <div className="bg-surface-container-high w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl p-6 pb-safe border border-outline-variant shadow-2xl animate-[slide-up_0.3s_ease-out]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-on-surface">Add Subject</h3>
              <button onClick={() => setShowSubjectModal(false)} className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center">
                <X className="w-5 h-5 text-on-surface-variant" />
              </button>
            </div>
            <form onSubmit={handleAddSubject} className="space-y-4">
              <div>
                <label className="block text-[13px] font-semibold text-on-surface-variant mb-1">Subject Name</label>
                <input required type="text" placeholder="e.g. Mathematics" value={newSubName} onChange={e => setNewSubName(e.target.value)} className="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-on-surface focus:outline-primary" />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-on-surface-variant mb-1">Time (Optional)</label>
                <input type="text" placeholder="e.g. 09:00 AM - 10:30 AM" value={newSubTime} onChange={e => setNewSubTime(e.target.value)} className="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-on-surface focus:outline-primary" />
              </div>
              <button type="submit" disabled={isPending} className="w-full bg-primary text-on-primary py-3.5 rounded-xl font-bold text-[15px] mt-2 shadow-md">
                Add Subject
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
