"use client";

import { useState, useEffect, useTransition } from "react";
import { Plus, Check, Circle, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";
import { addTodo, toggleTodo, deleteTodo } from "./actions";

export default function TodoPage() {
  const [todos, setTodos] = useState<any[]>([]);
  const [newTask, setNewTask] = useState("");
  const [isPending, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchTodos = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from('todos').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
        if (data) setTodos(data);
      }
      setIsLoading(false);
    };
    fetchTodos();
  }, []);

  const handleToggle = async (id: string, currentStatus: boolean) => {
    // Optimistic update
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    startTransition(async () => {
      await toggleTodo(id, currentStatus);
    });
  };

  const handleAdd = async () => {
    if (!newTask.trim()) return;
    const taskTitle = newTask.trim();
    setNewTask("");
    
    // Optimistic update (fake id)
    const tempId = Date.now().toString();
    const newTodo = { id: tempId, title: taskTitle, completed: false };
    setTodos([newTodo, ...todos]);
    
    startTransition(async () => {
      await addTodo(taskTitle);
      // Re-fetch to get real ID
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from('todos').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
        if (data) setTodos(data);
      }
    });
  };
  
  const handleDelete = async (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
    startTransition(async () => {
      await deleteTodo(id);
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface-container pt-8 px-5 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-[28px] font-bold text-on-surface tracking-tight">Todo</h1>
      </div>

      {/* Todo List */}
      <div className="space-y-3 flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex justify-center mt-10"><div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div></div>
        ) : todos.length === 0 ? (
          <div className="text-center text-on-surface-variant mt-10">No tasks pending. You're all caught up!</div>
        ) : (
          todos.map(todo => (
            <div 
              key={todo.id} 
              className={cn(
                "bg-surface-container-high p-4 rounded-xl shadow-sm border transition-all flex items-center gap-4",
                todo.completed ? "border-outline-variant bg-surface-container/50 opacity-60" : "border-outline-variant"
              )}
            >
              <button onClick={() => handleToggle(todo.id, todo.completed)} className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer",
                todo.completed ? "bg-primary text-on-primary" : "border-2 border-primary"
              )}>
                {todo.completed && <Check className="w-4 h-4" strokeWidth={3} />}
              </button>
              <span className={cn(
                "text-[16px] font-medium transition-colors flex-1 cursor-pointer",
                todo.completed ? "text-on-surface-variant line-through" : "text-on-surface"
              )} onClick={() => handleToggle(todo.id, todo.completed)}>
                {todo.title}
              </span>
              <button onClick={() => handleDelete(todo.id)} className="text-error opacity-50 hover:opacity-100 transition-opacity p-2">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Add Task Input */}
      <div className="fixed bottom-[80px] left-5 right-5 z-40">
        <div className="bg-surface-container-highest rounded-full shadow-lg border border-outline-variant p-2 flex items-center backdrop-blur-md">
          <input
            type="text"
            placeholder="Add a new task..."
            className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 px-4 text-on-surface placeholder-on-surface-variant font-medium text-[16px]"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => {
              if(e.key === 'Enter') handleAdd();
            }}
          />
          <button 
            className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md flex-shrink-0 active:scale-95 transition-transform disabled:opacity-50"
            onClick={handleAdd}
            disabled={isPending || !newTask.trim()}
          >
            <Plus className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
