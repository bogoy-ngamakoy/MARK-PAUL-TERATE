import React, { useState } from 'react';
import { CheckSquare, Plus, Trash2, CheckCircle, Clock, Tag, Sparkles, Filter } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Task {
  id: string;
  title: string;
  category: 'Work' | 'Study' | 'Mobile Dev';
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  timeEstimate: string;
}

export const TaskFlowApp: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Implement Expo Router v4 layout routes', category: 'Mobile Dev', priority: 'High', completed: true, timeEstimate: '45m' },
    { id: '2', title: 'Optimize Hermes byte-code bundle footprint', category: 'Mobile Dev', priority: 'High', completed: false, timeEstimate: '30m' },
    { id: '3', title: 'Review UM IT Capstone mobile specifications', category: 'Study', priority: 'Medium', completed: false, timeEstimate: '1h' },
    { id: '4', title: 'Ship TestFlight build via EAS Submit', category: 'Work', priority: 'High', completed: false, timeEstimate: '20m' },
    { id: '5', title: 'Configure Reanimated worklet layout physics', category: 'Mobile Dev', priority: 'Medium', completed: false, timeEstimate: '1.5h' },
  ]);

  const [activeFilter, setActiveFilter] = useState<'All' | 'Mobile Dev' | 'Work' | 'Study'>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<'Work' | 'Study' | 'Mobile Dev'>('Mobile Dev');
  const [newTaskPriority, setNewTaskPriority] = useState<'High' | 'Medium' | 'Low'>('High');

  const filteredTasks = tasks.filter((t) => activeFilter === 'All' || t.category === activeFilter);
  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100) || 0;

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextCompleted = !t.completed;
          if (nextCompleted) {
            confetti({ particleCount: 25, spread: 50, origin: { y: 0.6 } });
          }
          return { ...t, completed: nextCompleted };
        }
        return t;
      })
    );
  };

  const deleteTask = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle.trim(),
      category: newTaskCategory,
      priority: newTaskPriority,
      completed: false,
      timeEstimate: '30m',
    };

    setTasks([newTask, ...tasks]);
    setNewTaskTitle('');
    setShowAddModal(false);
    confetti({ particleCount: 20, spread: 45, origin: { y: 0.7 } });
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none text-xs">
      {/* Header */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center text-slate-950 font-bold shadow-sm shadow-blue-500/20">
            <CheckSquare className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="font-bold text-slate-100 leading-tight">TaskFlow</div>
            <div className="text-[10px] text-blue-400 font-mono">
              WatermelonDB Sync • {completedCount}/{tasks.length} Done
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-2.5 py-1 rounded-full bg-blue-500 text-slate-950 font-bold flex items-center gap-1 hover:bg-blue-400 active:scale-95 transition-all text-[11px] shadow-sm shadow-blue-500/30"
        >
          <Plus className="w-3 h-3" /> New
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 no-scrollbar">
        {/* Daily Velocity Progress */}
        <div className="p-3 rounded-2xl bg-gradient-to-r from-blue-950/60 to-slate-900 border border-blue-500/30">
          <div className="flex justify-between items-center text-slate-300 mb-1.5">
            <span className="text-[11px] font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-blue-400" /> Daily Sprint Velocity
            </span>
            <span className="font-mono text-blue-400 font-bold text-xs">{progressPercent}%</span>
          </div>

          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {(['All', 'Mobile Dev', 'Work', 'Study'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-blue-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Task Cards List */}
        <div className="space-y-2">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                task.completed
                  ? 'bg-slate-900/40 border-slate-800/60 opacity-60'
                  : 'bg-slate-900 border-slate-800 hover:border-blue-500/40'
              }`}
            >
              <div className="flex items-start gap-2.5 flex-1 pr-2">
                <button
                  type="button"
                  className={`mt-0.5 w-4 h-4 rounded-md border flex items-center justify-center transition-all ${
                    task.completed
                      ? 'bg-blue-500 border-blue-500 text-slate-950'
                      : 'border-slate-600 hover:border-blue-400'
                  }`}
                >
                  {task.completed && <CheckCircle className="w-3.5 h-3.5" />}
                </button>

                <div className="flex-1">
                  <div
                    className={`font-semibold text-xs leading-snug transition-all ${
                      task.completed ? 'line-through text-slate-500' : 'text-slate-200'
                    }`}
                  >
                    {task.title}
                  </div>

                  <div className="flex items-center gap-2 mt-1 font-mono text-[9px]">
                    <span
                      className={`px-1.5 py-0.2 rounded ${
                        task.category === 'Mobile Dev'
                          ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                          : task.category === 'Work'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}
                    >
                      {task.category}
                    </span>

                    <span
                      className={`font-bold ${
                        task.priority === 'High'
                          ? 'text-rose-400'
                          : task.priority === 'Medium'
                          ? 'text-amber-400'
                          : 'text-slate-400'
                      }`}
                    >
                      • {task.priority}
                    </span>

                    <span className="text-slate-500 flex items-center gap-0.5">
                      <Clock className="w-2.5 h-2.5" /> {task.timeEstimate}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={(e) => deleteTask(task.id, e)}
                className="p-1 rounded text-slate-600 hover:text-rose-400 hover:bg-slate-800 transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-30 p-4 flex flex-col justify-end">
          <div className="bg-slate-900 border border-blue-500/40 rounded-2xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-100 text-sm">New Task</span>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleAddTask} className="space-y-2.5">
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Integrate Reanimated bottom sheet"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Category</label>
                  <select
                    value={newTaskCategory}
                    onChange={(e: any) => setNewTaskCategory(e.target.value)}
                    className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300"
                  >
                    <option value="Mobile Dev">Mobile Dev</option>
                    <option value="Work">Work</option>
                    <option value="Study">Study</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Priority</label>
                  <select
                    value={newTaskPriority}
                    onChange={(e: any) => setNewTaskPriority(e.target.value)}
                    className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-blue-500 text-slate-950 font-bold rounded-xl active:scale-95 transition-all text-xs shadow-md shadow-blue-500/30"
              >
                Add to Daily Flow
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
