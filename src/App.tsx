import { useState, useEffect } from "react";
import { Fish, Download, Sparkles } from "lucide-react";

const jokes = [
  "摸鱼不是偷懒，是给大脑做拉伸",
  "工作使我疲惫，摸鱼使我陶醉",
  "今天的鱼也摸得格外香",
  "摸鱼是为了更好地划水",
  "上班摸鱼，快乐似神仙",
  "摸鱼，是一种生活态度",
  "不摸鱼，怎么知道今天是星期几",
  "摸鱼达人，从不加班",
  "今日摸鱼，明日继续摸鱼",
  "摸鱼使我快乐，快乐使我健康",
];

const shareTexts = [
  "今天也是摸鱼的一天呢",
  "摸鱼中，请勿打扰",
  "专业摸鱼，拒绝内卷",
  "又是充实的摸鱼日",
  "摸鱼使我年轻",
];

function App() {
  const [isFishing, setIsFishing] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [dailyTotal, setDailyTotal] = useState(0);
  const [currentJoke, setCurrentJoke] = useState("");
  const [showPoster, setShowPoster] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [hasAutoSaved, setHasAutoSaved] = useState(false);
  const [theme, setTheme] = useState<"default" | "excel">("default");
  const [petMessage, setPetMessage] = useState<string | null>(null);
  const [showPetMessage, setShowPetMessage] = useState(false);
  const petMessages = [
    "咕噜咕噜～",
    "再摸一会儿嘛",
    "老板来了！快切模式！",
    "今天也要摸鱼哦",
    "小鱼陪你一起摸",
    "摸鱼使我快乐",
    "你已经摸鱼很久啦",
    "再摸下去我要变胖了",
  ];

  const handlePetClick = () => {
    const randomMsg =
      petMessages[Math.floor(Math.random() * petMessages.length)];
    setPetMessage(randomMsg);
    setShowPetMessage(true);
    // 3秒后自动隐藏气泡
    setTimeout(() => setShowPetMessage(false), 3000);
  };
  const getPetState = () => {
    const total = dailyTotal + (isFishing ? currentTime : 0);
    if (total >= 7200) {
      // 2小时 = 7200秒
      return "rainbow"; // 彩虹状态
    } else if (total >= 1800) {
      // 30分钟 = 1800秒
      return "bubble"; // 冒泡状态
    }
    return "normal";
  };
  const getRank = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return "晨型摸鱼家";
    if (hour >= 12 && hour < 18) return "下午茶选手";
    if (hour >= 18 && hour < 24) return "深夜摸鱼人";
    return "不要命了";
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}小时 ${m}分 ${s}秒`;
    if (m > 0) return `${m}分 ${s}秒`;
    return `${s}秒`;
  };

  useEffect(() => {
    const today = new Date().toDateString();
    const stored = localStorage.getItem("fishingData");
    if (stored) {
      const data = JSON.parse(stored);
      if (data.date === today) {
        setDailyTotal(data.total);
      } else {
        localStorage.setItem(
          "fishingData",
          JSON.stringify({ date: today, total: 0 }),
        );
        setDailyTotal(0);
      }
    } else {
      localStorage.setItem(
        "fishingData",
        JSON.stringify({ date: today, total: 0 }),
      );
    }
  }, []);

  useEffect(() => {
    let interval: number;
    if (isFishing) {
      interval = setInterval(() => {
        setCurrentTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isFishing]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && isFishing && currentTime > 0 && !hasAutoSaved) {
        autoEndFishing(currentTime, dailyTotal);
      }
    };

    const handleBeforeUnload = () => {
      if (isFishing && currentTime > 0 && !hasAutoSaved) {
        saveFishingData(currentTime, dailyTotal);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [isFishing, currentTime, dailyTotal, hasAutoSaved]);

  const saveFishingData = (time: number, currentDaily: number) => {
    const newTotal = currentDaily + time;
    const today = new Date().toDateString();
    localStorage.setItem(
      "fishingData",
      JSON.stringify({ date: today, total: newTotal }),
    );
    return newTotal;
  };

  const autoEndFishing = (time: number, currentDaily: number) => {
    if (time > 0) {
      const newTotal = saveFishingData(time, currentDaily);
      setDailyTotal(newTotal);
      setCurrentTime(0);
      setIsFishing(false);
      setHasAutoSaved(true);
      return true;
    }
    return false;
  };

  const toggleFishing = () => {
    if (!isFishing) {
      setIsFishing(true);
      setStartTime(Date.now());
      setCurrentTime(0);
      setHasAutoSaved(false);
      setCurrentJoke(jokes[Math.floor(Math.random() * jokes.length)]);
    } else {
      if (!hasAutoSaved) {
        const newTotal = saveFishingData(currentTime, dailyTotal);
        setDailyTotal(newTotal);
      }
      setCurrentTime(0);
      setIsFishing(false);
      setHasAutoSaved(false);
    }
  };

  const generatePoster = () => {
    setShowPoster(true);
  };

  const savePoster = () => {
    alert(
      "功能提示：在实际应用中，这里可以使用 html2canvas 等库将海报保存为图片",
    );
  };
  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex flex-col items-center justify-between p-6 text-white font-sans relative theme-${theme}`}
    >
      {/* Excel 模式下的行号列标 */}
      {theme === "excel" && (
        <>
          {/* 顶部列标：A 到 J（你可以增加更多） */}
          <div className="excel-header">
            <span>A</span>
            <span>B</span>
            <span>C</span>
            <span>D</span>
            <span>E</span>
            <span>F</span>
            <span>G</span>
            <span>H</span>
            <span>I</span>
            <span>J</span>
          </div>

          {/* 左侧行号：1 到 20（你可以增加更多） */}
          <div className="excel-row-numbers">
            {[...Array(20).keys()].map((i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
        </>
      )}
      <div className="w-full max-w-md flex-1 flex flex-col items-center justify-center">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Fish className="w-8 h-8 text-cyan-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              摸鱼高手
            </h1>
          </div>
          <div className="inline-block px-4 py-1 bg-purple-500/30 rounded-full text-sm backdrop-blur-sm border border-purple-400/30">
            {getRank()}
          </div>
        </div>

        <button
          onClick={toggleFishing}
          className={`w-64 h-64 rounded-full font-bold text-2xl transition-all duration-300 shadow-2xl ${
            isFishing
              ? "bg-gradient-to-br from-cyan-500 to-blue-600 animate-pulse scale-95"
              : "bg-gradient-to-br from-purple-500 to-pink-600 hover:scale-105 hover:shadow-purple-500/50"
          }`}
        >
          {isFishing ? "摸鱼中..." : "开始摸鱼"}
        </button>

        <div className="mt-12 space-y-4 text-center w-full">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <p className="text-gray-300 text-sm mb-1">本次摸鱼时长</p>
            <p className="text-3xl font-bold text-cyan-400">
              {formatTime(currentTime)}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <p className="text-gray-300 text-sm mb-1">今日累计摸鱼</p>
            <p className="text-3xl font-bold text-purple-400">
              {formatTime(dailyTotal + (isFishing ? currentTime : 0))}
            </p>
          </div>
        </div>

        {currentJoke && (
          <div className="mt-6 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 backdrop-blur-sm rounded-xl p-4 border border-cyan-400/30 animate-fade-in">
            <div className="flex items-start gap-2">
              <Sparkles className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm leading-relaxed">{currentJoke}</p>
            </div>
          </div>
        )}
      </div>
      <button
        onClick={generatePoster}
        disabled={currentTime === 0 && dailyTotal === 0}
        className="w-full max-w-md bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 hover:scale-105 mb-4"
      >
        生成摸鱼海报
      </button>
      <div className="flex justify-center gap-4 mt-2 mb-4">
        <button
          onClick={() => setTheme("default")}
          className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
            theme === "default"
              ? "bg-cyan-500 text-white"
              : "bg-white/20 text-white/80"
          }`}
        >
          🐟 摸鱼模式
        </button>
        <button
          onClick={() => setTheme("excel")}
          className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
            theme === "excel"
              ? "bg-green-600 text-white"
              : "bg-white/20 text-white/80"
          }`}
        >
          📊 老板模式
        </button>
      </div>
      {showPoster && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50"
          onClick={() => setShowPoster(false)}
        >
          <div
            className="bg-gradient-to-br from-purple-600 via-pink-600 to-purple-700 rounded-3xl p-8 max-w-sm w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <Fish className="w-16 h-16 text-white" />
              </div>

              <h2 className="text-3xl font-bold">摸鱼高手</h2>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                <div>
                  <p className="text-sm text-white/80 mb-1">当前段位</p>
                  <p className="text-2xl font-bold">{getRank()}</p>
                </div>

                <div className="border-t border-white/30 pt-4">
                  <p className="text-sm text-white/80 mb-1">本次摸鱼时长</p>
                  <p className="text-2xl font-bold">
                    {formatTime(currentTime)}
                  </p>
                </div>

                <div className="border-t border-white/30 pt-4">
                  <p className="text-sm text-white/80 mb-1">今日累计</p>
                  <p className="text-2xl font-bold">
                    {formatTime(dailyTotal + (isFishing ? currentTime : 0))}
                  </p>
                </div>
              </div>

              <p className="text-lg italic">
                "{shareTexts[Math.floor(Math.random() * shareTexts.length)]}"
              </p>

              <button
                onClick={savePoster}
                className="w-full bg-white text-purple-600 hover:bg-gray-100 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-5 h-5" />
                保存图片
              </button>
            </div>
          </div>
        </div>
      )}
      {/* 漂浮的小鱼和气泡 */}
      <span className="absolute top-10 left-5 text-4xl opacity-30 animate-bounce pointer-events-none select-none">
        🐡
      </span>
      <span className="absolute bottom-20 right-5 text-5xl opacity-20 animate-pulse pointer-events-none select-none">
        🐙
      </span>
      <span className="absolute top-1/4 right-5 text-8xl opacity-20 pointer-events-none select-none">
        🪸
      </span>
      <span className="absolute bottom-10 left-1/4 text-2xl opacity-15 animate-pulse pointer-events-none select-none">
        🫧
      </span>
      {/* 大号海洋装饰 */}
      <span className="absolute top-1/4 left-5 text-8xl opacity-20 pointer-events-none select-none">
        🐚
      </span>
      <span className="absolute bottom-1/4 right-10 text-8xl opacity-20 pointer-events-none select-none">
        ⭐
      </span>
      <span className="absolute top-2/3 left-2 text-7xl opacity-15 pointer-events-none select-none">
        🐠
      </span>
      <span className="absolute bottom-1/3 right-1/3 text-8xl opacity-15 pointer-events-none select-none">
        🐳
      </span>
      <span className="absolute top-1/2 right-5 text-8xl opacity-10 pointer-events-none select-none">
        🌊
      </span>
      <span className="absolute bottom-10 left-1/3 text-7xl opacity-10 pointer-events-none select-none">
        🐡
      </span>{" "}
      {/* 可选，如果有空间 */}
      <span className="absolute top-5 left-1/2 text-8xl opacity-10 pointer-events-none select-none animate-pulse">
        🫧
      </span>{" "}
      {/* 气泡可保留微动 */}
      <span className="absolute bottom-20 right-1/2 text-8xl opacity-10 pointer-events-none select-none animate-pulse">
        🫧
      </span>{" "}
      {/* 桌面宠物小鱼 */}
      <div
        className="fixed bottom-6 right-6 z-50 cursor-pointer select-none"
        onClick={handlePetClick}
      >
        <div
          className={`text-6xl transition-all duration-500 ${
            getPetState() === "rainbow"
              ? "animate-spin-slow text-transparent bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 bg-clip-text"
              : getPetState() === "bubble"
                ? "animate-bubble"
                : ""
          }`}
        ></div>
        {getPetState() === "bubble" && (
          <div className="absolute -top-4 -right-2 text-2xl animate-pulse">
            🫧
          </div>
        )}
        {showPetMessage && petMessage && (
          <div className="absolute bottom-full right-0 mb-2 whitespace-nowrap bg-white text-gray-800 text-sm py-2 px-4 rounded-full shadow-lg animate-fade-in-up">
            {petMessage}
            <div className="absolute top-full right-4 w-3 h-3 bg-white transform rotate-45"></div>
          </div>
        )}
      </div>
      {/* 桌面宠物小鱼 - 缓慢游动版 */}
      <div
        className="fixed bottom-6 right-6 z-50 cursor-pointer select-none animate-swim"
        onClick={handlePetClick}
      >
        <div
          className={`text-6xl transition-all duration-500 ${
            getPetState() === "rainbow"
              ? "text-transparent bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 bg-clip-text"
              : ""
          }`}
        >
          🐟
        </div>
        {/* 冒泡状态时显示额外小泡泡 */}
        {getPetState() === "bubble" && (
          <div className="absolute -top-4 -right-2 text-2xl animate-pulse">
            🫧
          </div>
        )}
        {/* 点击后显示的气泡消息 */}
        {showPetMessage && petMessage && (
          <div className="absolute bottom-full right-0 mb-2 whitespace-nowrap bg-white text-gray-800 text-sm py-2 px-4 rounded-full shadow-lg animate-fade-in-up">
            {petMessage}
            <div className="absolute top-full right-4 w-3 h-3 bg-white transform rotate-45"></div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
