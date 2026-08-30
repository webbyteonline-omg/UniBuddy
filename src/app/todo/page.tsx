"use client";

import { useState } from "react";
import { Plus, Check, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data
const MOCK_TODOS = [
  { id: "1", text: "Buy new lab manual", isDone: false, due: "today" },
  { id: "2", text: "Review OS notes", isDone: true, due: "today" },
  { id: "3", text: "Submit DBMS Assignment", isDone: false, due: "week" },
];

const TABS = ["Today", "Week", "Month", "All"];

export default function TodoPage() {
  const [activeTab, setActiveTab] = useState("Today");
  const [todos, setTodos] = useState(MOCK_TODOS);
  const [newTask, setNewTask] = useState("");

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, isDone: !t.isDone } : t));
  };

  const filteredTodos = todos.filter(t => {
    if (activeTab === "All") return true;
    if (activeTab === "Today") return t.due === "today";
    if (activeTab === "Week") return t.due === "today" || t.due === "week";
    return true;
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F6FB] pt-8 px-5 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Todo</h1>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1 flex mb-6">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 text-sm font-semibold py-2 rounded-lg transition-colors",
              activeTab === tab 
                ? "bg-[#0B7A51] text-white shadow-sm" 
                : "text-gray-500 hover:text-gray-900 bg-transparent"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Todo List */}
      <div className="space-y-3 flex-1 overflow-y-auto">
        {filteredTodos.map(todo => (
          <div 
            key={todo.id} 
            onClick={() => toggleTodo(todo.id)}
            className={cn(
              "bg-white p-4 rounded-xl shadow-sm border transition-all cursor-pointer flex items-center gap-4",
              todo.isDone ? "border-gray-100 bg-gray-50/50" : "border-[#A5D0BB]/40 hover:border-[#0B7A51]/40"
            )}
          >
            <div className={cn(
              "w-6 h-6 rounded-full flex items-center justify-center transition-colors flex-shrink-0",
              todo.isDone ? "bg-[#B49E7C] text-white" : "border-2 border-[#A5D0BB]"
            )}>
              {todo.isDone && <Check className="w-4 h-4" strokeWidth={3} />}
            </div>
            <span className={cn(
              "text-[15px] font-medium transition-colors",
              todo.isDone ? "text-gray-400 line-through" : "text-gray-800"
            )}>
              {todo.text}
            </span>
          </div>
        ))}
      </div>

      {/* Add Task Input (Sticky bottom before nav) */}
      <div className="fixed bottom-[80px] left-5 right-5 z-40">
        <div className="bg-[#E4E9F7] rounded-full shadow-lg border border-white/50 p-2 flex items-center">
          <input
            type="text"
            placeholder="Add a task..."
            className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 px-4 text-gray-800 placeholder-gray-500 font-medium"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => {
              if(e.key === 'Enter' && newTask.trim()) {
                setTodos([...todos, { id: Date.now().toString(), text: newTask, isDone: false, due: activeTab.toLowerCase() }]);
                setNewTask("");
              }
            }}
          />
          <button 
            className="w-10 h-10 rounded-full bg-[#0B7A51] text-white flex items-center justify-center shadow-md flex-shrink-0 hover:bg-[#096643] transition-colors"
            onClick={() => {
              if(newTask.trim()) {
                setTodos([...todos, { id: Date.now().toString(), text: newTask, isDone: false, due: activeTab.toLowerCase() }]);
                setNewTask("");
              }
            }}
          >
            <Plus className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
