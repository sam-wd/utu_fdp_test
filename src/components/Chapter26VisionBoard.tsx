import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Plus, Sparkles, Trophy, Compass, Heart, Briefcase, Smile } from 'lucide-react';
import { VisionGoal } from '../types';
import { playGlassClink } from '../utils/soundEffects';

interface Chapter26VisionBoardProps {
  onTriggerConfetti: () => void;
}

const defaultGoals: VisionGoal[] = [
  { id: '1', title: 'Take a weekend solo trip or spa getaway ✈️', category: 'Travel', completed: true },
  { id: '2', title: 'Host an aesthetic candlelit sunset dinner party 🥂', category: 'Fun', completed: true },
  { id: '3', title: 'Prioritize daily self-care & glowing skincare routine 🧘‍♀️', category: 'Self-Care', completed: false },
  { id: '4', title: 'Master 2 signature chic cocktail / mocktail recipes 🍹', category: 'Fun', completed: false },
  { id: '5', title: 'Launch or elevate a passion project / career milestone 🚀', category: 'Career', completed: false },
  { id: '6', title: 'Write a time-capsule letter to my 30-year-old self 💌', category: 'Self-Care', completed: false },
  { id: '7', title: 'Treat myself to a milestone piece I truly cherish 💎', category: 'Self-Care', completed: true },
  { id: '8', title: 'Attend a live rooftop music concert at golden hour 🌅', category: 'Travel', completed: false },
  { id: '9', title: 'Learn a new skill, language, or creative art form 🎨', category: 'Career', completed: false },
  { id: '10', title: 'Build healthy financial boundaries & investment goals 📈', category: 'Career', completed: false },
];

export const Chapter26VisionBoard: React.FC<Chapter26VisionBoardProps> = ({ onTriggerConfetti }) => {
  const [goals, setGoals] = useState<VisionGoal[]>(() => {
    const saved = localStorage.getItem('chapter26_vision_goals');
    return saved ? JSON.parse(saved) : defaultGoals;
  });
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState<VisionGoal['category']>('Self-Care');

  useEffect(() => {
    localStorage.setItem('chapter26_vision_goals', JSON.stringify(goals));
  }, [goals]);

  const toggleGoal = (id: string) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id === id) {
          const nextState = !g.completed;
          if (nextState) {
            playGlassClink();
            onTriggerConfetti();
          }
          return { ...g, completed: nextState };
        }
        return g;
      })
    );
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;

    const newGoal: VisionGoal = {
      id: Date.now().toString(),
      title: newGoalTitle.trim(),
      category: newGoalCategory,
      completed: false,
    };

    setGoals([newGoal, ...goals]);
    setNewGoalTitle('');
  };

  const categories = ['All', 'Travel', 'Career', 'Self-Care', 'Fun', 'Relationships'];

  const filteredGoals = goals.filter((g) => (activeCategory === 'All' ? true : g.category === activeCategory));

  const completedCount = goals.filter((g) => g.completed).length;
  const progressPercent = Math.round((completedCount / (goals.length || 1)) * 100);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-rose-100 shadow-md space-y-8">
        {/* Header & Progress Ring */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-rose-100">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Trophy className="w-3.5 h-3.5" />
              <span>Chapter 26 Vision &amp; Goals</span>
            </div>
            <h2 className="text-3xl font-serif font-extrabold text-gray-900">
              26 Bucket List Dreams 🌟
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Curate your goals, track your milestones, and manifest a year of beauty and growth.
            </p>
          </div>

          {/* Progress Bar Badge */}
          <div className="bg-gradient-to-r from-rose-500 to-pink-500 text-white p-5 rounded-2xl flex items-center space-x-4 shadow-sm min-w-[240px]">
            <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center font-serif font-bold text-xl border border-white/30">
              {progressPercent}%
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-rose-100 font-semibold">
                Milestones Achieved
              </p>
              <p className="text-lg font-bold">
                {completedCount} of {goals.length} Goals
              </p>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'bg-rose-50/60 text-gray-600 hover:bg-rose-100/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Add Goal Form */}
        <form onSubmit={handleAddGoal} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={newGoalTitle}
            onChange={(e) => setNewGoalTitle(e.target.value)}
            placeholder="✨ Add a new dream or goal for Chapter 26..."
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none text-sm"
          />
          <select
            value={newGoalCategory}
            onChange={(e) => setNewGoalCategory(e.target.value as VisionGoal['category'])}
            className="px-4 py-3 rounded-xl border border-gray-200 focus:border-rose-400 outline-none text-sm bg-white font-medium text-gray-700"
          >
            <option value="Self-Care">Self-Care</option>
            <option value="Travel">Travel</option>
            <option value="Career">Career</option>
            <option value="Fun">Fun</option>
            <option value="Relationships">Relationships</option>
          </select>
          <button
            type="submit"
            className="px-5 py-3 rounded-xl bg-gray-900 hover:bg-black text-white text-sm font-semibold shadow-xs flex items-center justify-center space-x-1 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Goal</span>
          </button>
        </form>

        {/* Goals List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredGoals.map((goal) => (
            <div
              key={goal.id}
              onClick={() => toggleGoal(goal.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 group ${
                goal.completed
                  ? 'bg-emerald-50/50 border-emerald-200 text-gray-500'
                  : 'bg-white border-rose-100 hover:border-rose-300 shadow-2xs hover:shadow-xs'
              }`}
            >
              <div className="mt-0.5 transition-transform group-hover:scale-110">
                {goal.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-300 group-hover:text-rose-400" />
                )}
              </div>
              <div className="flex-1">
                <p
                  className={`text-sm font-medium leading-snug ${
                    goal.completed ? 'line-through text-gray-400' : 'text-gray-900'
                  }`}
                >
                  {goal.title}
                </p>
                <span className="inline-block text-[10px] uppercase font-bold text-rose-500 tracking-wider mt-1">
                  {goal.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
