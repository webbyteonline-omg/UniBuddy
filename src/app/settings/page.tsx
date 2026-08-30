"use client";

import { ChevronRight, Calendar, Flag, Moon, Bell, Settings as SettingsIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F4F6FB] pb-24">
      {/* Header */}
      <div className="flex justify-between items-center pt-12 px-6 mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
      </div>

      <div className="px-5 space-y-6">
        
        {/* Profile Card */}
        <div className="bg-[#E6ECF5] rounded-2xl p-4 flex items-center gap-4 border border-white/50 shadow-sm">
          <div className="w-14 h-14 bg-[#0B7A51] rounded-full flex items-center justify-center text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
              <line x1="9" y1="9" x2="9.01" y2="9"></line>
              <line x1="15" y1="9" x2="15.01" y2="9"></line>
            </svg>
          </div>
          <div>
            <h2 className="font-semibold text-slate-900 text-[17px]">Alex Chen</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">alex.chen@university.edu</p>
          </div>
        </div>

        {/* Academic Settings */}
        <div>
          <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 pl-2">Academic Settings</h3>
          <div className="bg-[#E6ECF5] rounded-xl border border-white/50 shadow-sm overflow-hidden">
            <SettingRow icon={Calendar} title="Semester Dates" value="Oct 1 - Jan 15" />
            <SettingRow icon={Flag} title="Target Attendance" value="75%" valueClassName="bg-amber-500 text-white px-2 py-0.5 rounded text-[11px] font-bold" isLast />
          </div>
        </div>

        {/* App Preferences */}
        <div>
          <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 pl-2">App Preferences</h3>
          <div className="bg-[#E6ECF5] rounded-xl border border-white/50 shadow-sm overflow-hidden">
            <SettingRow icon={Moon} title="Theme" value="Dark" />
            <SettingRow icon={Bell} title="Notifications" value="Enabled" isLast />
          </div>
        </div>

        {/* Account Settings */}
        <div className="bg-[#E6ECF5] rounded-xl border border-white/50 shadow-sm overflow-hidden">
          <SettingRow icon={SettingsIcon} title="Account Settings" isLast />
        </div>

        {/* Logout */}
        <button className="w-full bg-[#E6ECF5] rounded-xl p-4 flex items-center justify-center text-[15px] text-slate-700 hover:text-slate-900 font-medium border border-white/50 shadow-sm transition-colors active:scale-95">
          Log Out
        </button>

        <div className="text-center pb-4">
          <p className="text-[11px] text-slate-400 font-medium">Version 1.0.0 (Build 001)</p>
        </div>

      </div>
    </div>
  );
}

function SettingRow({ icon: Icon, title, value, valueClassName, isLast }: any) {
  return (
    <div className={cn(
      "flex items-center justify-between p-4 bg-transparent cursor-pointer hover:bg-white/40 transition-colors",
      !isLast && "border-b border-white/60"
    )}>
      <div className="flex items-center gap-4">
        <Icon className="w-5 h-5 text-slate-700" strokeWidth={1.5} />
        <span className="text-[15px] font-medium text-slate-900">{title}</span>
      </div>
      <div className="flex items-center gap-3">
        {value && (
          <span className={cn("text-[13px] text-slate-600 font-medium", valueClassName)}>
            {value}
          </span>
        )}
        <ChevronRight className="w-4 h-4 text-slate-400" />
      </div>
    </div>
  );
}
