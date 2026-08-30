import { CheckCircle2, Clock, CalendarIcon, ChevronRight } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return null; // Handled by middleware redirect
  }

  // Fetch all necessary data concurrently
  const [
    { data: subjects },
    { data: todos },
    { data: deadlines },
    { data: profile }
  ] = await Promise.all([
    supabase.from('subjects').select('*').eq('user_id', user.id),
    supabase.from('todos').select('*').eq('user_id', user.id).eq('completed', false),
    supabase.from('deadlines').select('*').eq('user_id', user.id).gte('due_date', new Date().toISOString()).order('due_date', { ascending: true }).limit(3),
    supabase.from('profile_settings').select('*').eq('user_id', user.id).single()
  ]);

  // Calculations
  const classesAttended = subjects?.reduce((acc, sub) => acc + (sub.classes_attended || 0), 0) || 0;
  const classesHeld = subjects?.reduce((acc, sub) => acc + (sub.total_classes || 0), 0) || 0;
  const overallPercent = classesHeld > 0 ? Math.round((classesAttended / classesHeld) * 100) : 0;
  
  const pendingTodos = todos?.length || 0;
  
  // Date calculations
  const calculateDaysLeft = (targetDate: string | null) => {
    if (!targetDate) return '-';
    const diff = new Date(targetDate).getTime() - new Date().getTime();
    return diff > 0 ? Math.ceil(diff / (1000 * 3600 * 24)) : 0;
  };

  const midsemDays = calculateDaysLeft(profile?.midsem_date);
  const endsemDays = calculateDaysLeft(profile?.endsem_date);

  const initial = user.email ? user.email.charAt(0).toUpperCase() : 'U';

  return (
    <div className="flex flex-col min-h-screen bg-surface-container pb-24">
      <header className="fixed top-0 inset-x-0 z-50 bg-surface-container/80 backdrop-blur-xl pt-safe">
        <div className="h-14 px-6 flex items-center justify-between">
          <span className="text-[20px] font-medium tracking-tight text-on-surface">Home</span>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-on-primary font-bold text-sm">{initial}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 relative w-full pt-20 px-6 bg-surface-container">
        <div className="flex flex-col w-full gap-6 animate-[fade-in_0.3s_ease-out]">
          
          {/* Greeting */}
          <div className="flex flex-col gap-1 mt-3">
            <h1 className="text-[24px] font-semibold tracking-tight text-on-surface">Morning, {initial}.</h1>
            <p className="text-[16px] text-on-surface-variant">Here is your daily overview.</p>
          </div>
          
          {/* Hero Stat: Overall Attendance */}
          <div className="bg-surface-container-high rounded-xl p-6 border border-outline-variant flex flex-col items-center justify-center gap-3 relative overflow-hidden transition-all active:scale-[0.98]">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent pointer-events-none"></div>
            <div className="text-center z-10">
              <span className="text-[72px] font-bold leading-none tracking-tighter text-secondary block mb-2">{overallPercent}%</span>
              <span className="text-[12px] font-semibold text-on-surface-variant uppercase tracking-wider block">Overall Attendance</span>
            </div>
            <div className="bg-surface-container-highest px-4 py-2 rounded-full border border-outline-variant z-10 mt-2">
              <span className="text-[14px] text-on-surface">{classesAttended} / {classesHeld} classes attended</span>
            </div>
          </div>
          
          {/* Countdown Section */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-container-high rounded-xl p-3 border border-outline-variant flex flex-col gap-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-error-container/20 rounded-bl-full pointer-events-none"></div>
              <div className="flex items-center gap-2">
                <Clock className="text-error w-5 h-5" />
                <span className="text-[12px] font-semibold text-on-surface-variant uppercase">Midsem</span>
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-[24px] font-semibold text-on-surface">{midsemDays}</span>
                <span className="text-[14px] text-on-surface-variant">days</span>
              </div>
            </div>
            
            <div className="bg-surface-container-high rounded-xl p-3 border border-outline-variant flex flex-col gap-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-tertiary-container/20 rounded-bl-full pointer-events-none"></div>
              <div className="flex items-center gap-2">
                <CalendarIcon className="text-tertiary w-5 h-5" />
                <span className="text-[12px] font-semibold text-on-surface-variant uppercase">Endsem</span>
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-[24px] font-semibold text-on-surface">{endsemDays}</span>
                <span className="text-[14px] text-on-surface-variant">days</span>
              </div>
            </div>
          </div>

          {/* At-a-glance */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[20px] font-medium text-on-surface">At a glance</h2>
            <div className="bg-surface-container-high rounded-xl border border-outline-variant flex flex-col divide-y divide-outline-variant">
              
              {/* Todo Stat */}
              <Link href="/todo" className="p-4 flex items-center gap-4 active:bg-surface-container-highest transition-colors">
                <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center shrink-0">
                  <CheckCircle2 className="text-on-primary-container w-5 h-5" />
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-[16px] text-on-surface truncate">{pendingTodos} todos left today</span>
                  <span className="text-[14px] text-on-surface-variant truncate">Stay focused</span>
                </div>
                <ChevronRight className="text-on-surface-variant w-5 h-5" />
              </Link>
              
              {/* Deadline Stat */}
              {deadlines?.map(d => (
                <Link key={d.id} href="/deadlines" className="p-4 flex items-center gap-4 active:bg-surface-container-highest transition-colors">
                  <div className="w-10 h-10 rounded-full bg-error-container/30 flex items-center justify-center shrink-0">
                    <Clock className="text-error w-5 h-5" />
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="text-[16px] text-on-surface truncate">{d.title}</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="bg-error-container text-on-error-container text-[10px] font-semibold px-1.5 py-0.5 rounded uppercase tracking-wider">Due in {calculateDaysLeft(d.due_date)} days</span>
                    </div>
                  </div>
                  <ChevronRight className="text-on-surface-variant w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
