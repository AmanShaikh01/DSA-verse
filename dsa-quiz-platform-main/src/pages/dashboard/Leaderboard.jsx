import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Medal, Award, Crown, Calendar } from "lucide-react";
import Card from "../../components/ui/Card";

const podiumColors = {
  gold: "bg-yellow-400 text-yellow-900 shadow-lg shadow-yellow-500/50",
  silver: "bg-gray-300 text-gray-900 shadow-lg shadow-gray-400/50",
  bronze: "bg-amber-600 text-amber-100 shadow-lg shadow-amber-500/50",
  normal: "bg-gray-800 text-white shadow-lg shadow-gray-700/50"
};

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState("weekly");
  const [weeklyData, setWeeklyData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [timeLeft, setTimeLeft] = useState({ days: 0, weeks: 0 });

  // Example: 30 players
  const samplePlayers = Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    displayName: "Aman",
    email: "aman@example.com",
    score: Math.floor(Math.random() * 2000) + 500
  }));

  useEffect(() => {
    const sortedWeekly = [...samplePlayers].sort((a, b) => b.score - a.score);
    const sortedMonthly = [...samplePlayers]
      .map(p => ({ ...p, score: p.score + Math.floor(Math.random() * 1000) }))
      .sort((a, b) => b.score - a.score);

    setWeeklyData(sortedWeekly);
    setMonthlyData(sortedMonthly);

    const updateTimer = () => {
      const now = new Date();
      const endOfWeek = new Date(now);
      endOfWeek.setDate(now.getDate() + (7 - now.getDay()));
      const daysLeft = Math.ceil((endOfWeek - now) / (1000 * 60 * 60 * 24));

      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      const weeksLeft = Math.ceil((endOfMonth - now) / (1000 * 60 * 60 * 24 * 7));

      setTimeLeft({ days: daysLeft, weeks: weeksLeft });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const getTopFive = data => data.slice(0, 5);
  const getRest = data => data.slice(5);

  return (
    <div className="space-y-6">
      {/* Header with timer */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
            <Crown className="h-8 w-8 text-yellow-400" />
            {activeTab === "weekly" ? "Weekly Top Performers" : "Monthly Top Performers"}
          </h1>
          <p className="text-gray-400">
            {activeTab === "weekly" ? "Resets every Sunday" : "Resets every 1st of month"}
          </p>
        </div>
        <div className="bg-gray-800 p-3 rounded-lg text-center text-white shadow-lg">
          <Calendar className="mx-auto mb-1 text-blue-400" />
          <p className="text-sm">Week ends in: {timeLeft.days} days</p>
          <p className="text-sm">Month ends in: {timeLeft.weeks} weeks</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4">
        <button
          onClick={() => setActiveTab("weekly")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "weekly" ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300"
          }`}
        >
          Weekly
        </button>
        <button
          onClick={() => setActiveTab("monthly")}
          className={`px-4 py-2 rounded-lg ${
            activeTab === "monthly" ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300"
          }`}
        >
          Monthly
        </button>
      </div>

      {/* Content */}
      <div className="overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ x: activeTab === "weekly" ? -100 : 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: activeTab === "weekly" ? 100 : -100, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Top 5 Podium */}
            <div className="grid gap-3 sm:grid-cols-5">
              {getTopFive(activeTab === "weekly" ? weeklyData : monthlyData).map((user, idx) => (
                <PodiumCard
                  key={user.id}
                  rank={idx + 1}
                  user={user}
                  color={
                    idx === 0
                      ? "gold"
                      : idx === 1
                      ? "silver"
                      : idx === 2
                      ? "bronze"
                      : "normal"
                  }
                  icon={
                    idx === 0 ? (
                      <Trophy />
                    ) : idx === 1 ? (
                      <Medal />
                    ) : idx === 2 ? (
                      <Award />
                    ) : null
                  }
                />
              ))}
            </div>

            {/* Scrollable Rest */}
            <Card className="p-4 mt-4 max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600">
              {getRest(activeTab === "weekly" ? weeklyData : monthlyData).map((u, i) => (
                <motion.div
                  key={u.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className="flex justify-between items-center border-b border-gray-700 py-3 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400 font-semibold w-6">#{i + 6}</span>
                    <div>
                      <h3 className="text-white font-medium">{u.displayName}</h3>
                      <p className="text-gray-400 text-sm">{u.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-blue-400 font-bold text-lg">{u.score}</p>
                    <p className="text-gray-500 text-xs">points</p>
                  </div>
                </motion.div>
              ))}
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

const PodiumCard = ({ rank, user, color, icon }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className={`rounded-lg p-3 flex flex-col items-center justify-center text-center ${podiumColors[color]} shadow-xl`}
    >
      <span className="text-xl mb-1">{rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : `#${rank}`}</span>
      <h3 className="text-md font-bold">{user.displayName}</h3>
      <p className="text-xs">{user.email}</p>
      <div className="flex items-center gap-1 mt-1">
        {icon}
        <span className="text-lg font-bold">{user.score}</span>
      </div>
      <span className="text-[10px]">points</span>
    </motion.div>
  );
};

export default Leaderboard;
