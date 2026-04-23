'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Lock, Unlock, ChevronLeft, AlertCircle, ShieldAlert, KeyRound } from 'lucide-react';

// 미션 데이터베이스 정의
const MISSIONS = [
  {
    id: 1,
    title: "메인 서버실 접근",
    description: "보안 패널이 잠겨있습니다. 관리자의 책상에서 발견한 단서를 조합해 알파벳 5자리 패스워드를 입력하십시오.",
    hints: ["단서 1: 주기율표의 원소 기호를 확인하십시오.", "단서 2: C(탄소), Y(이트륨), B(붕소), Er(에르븀)"],
    answer: "CYBER"
  },
  {
    id: 2,
    title: "방화벽 해제",
    description: "내부 시스템에 접근했습니다. 흩어진 데이터 조각을 논리적으로 배열하여 방화벽 무력화 코드를 알아내십시오.",
    hints: ["단서 1: 이진수 배열의 규칙성을 찾으십시오.", "단서 2: 1010은 10진수로 10을 의미합니다."],
    answer: "1010"
  },
  {
    id: 3,
    title: "암호화 프로토콜 우회",
    description: "생체 인식 시스템을 우회해야 합니다. 남겨진 음성 로그의 주파수 대역을 숫자로 입력하십시오.",
    hints: ["단서 1: 음성 로그의 백그라운드 노이즈에 힌트가 있습니다.", "단서 2: 모스 부호를 숫자로 변환하십시오."],
    answer: "7704"
  },
  {
    id: 4,
    title: "루트 권한 탈취",
    description: "마지막 보안 계층입니다. 관리자 권한을 얻기 위한 최종 패스프레이즈를 해독하십시오.",
    hints: ["단서 1: 벽에 적힌 형광 도료 문구를 자외선 랜턴으로 비추십시오.", "단서 2: 문구의 앞 글자만 조합하십시오."],
    answer: "NEON"
  },
  {
    id: 5,
    title: "시스템 포맷 취소",
    description: "자폭 시퀀스가 가동되었습니다. 물리적 킬 스위치의 일련번호를 입력해 시스템을 정지하십시오.",
    hints: ["단서 1: 방 중앙의 콘솔 하단 라벨을 확인하십시오.", "단서 2: 붉은색으로 표기된 영문과 숫자의 조합입니다."],
    answer: "X99ZERO"
  }
];

export default function EscapeRoomMVP() {
  // 상태 관리 (State Management)
  const [screen, setScreen] = useState<'intro' | 'dashboard' | 'mission'>('intro');
  const [timeLeft, setTimeLeft] = useState<number>(3600); // 60분 = 3600초
  const [unlockedLevel, setUnlockedLevel] = useState<number>(1);
  const [activeMissionId, setActiveMissionId] = useState<number | null>(null);
  const [hintLevels, setHintLevels] = useState<{ [key: number]: number }>({});
  const [answerInput, setAnswerInput] = useState<string>('');
  const [errorShake, setErrorShake] = useState<boolean>(false);

  // 카운트다운 타이머 로직
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (screen !== 'intro' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [screen, timeLeft]);

  // 시간 포맷팅 (MM:SS)
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // 진행률 계산
  const progressPercentage = ((unlockedLevel - 1) / MISSIONS.length) * 100;

  // 미션 접근 제어
  const openMission = (id: number) => {
    if (id <= unlockedLevel) {
      setActiveMissionId(id);
      setAnswerInput('');
      setScreen('mission');
    }
  };

  // 힌트 단계 제어
  const revealNextHint = () => {
    if (!activeMissionId) return;
    const currentLevel = hintLevels[activeMissionId] || 0;
    if (currentLevel < 3) {
      setHintLevels({ ...hintLevels, [activeMissionId]: currentLevel + 1 });
    }
  };

  // 정답 검증 로직
  const checkAnswer = () => {
    const mission = MISSIONS.find(m => m.id === activeMissionId);
    if (!mission) return;

    if (answerInput.trim().toUpperCase() === mission.answer.toUpperCase()) {
      if (activeMissionId === unlockedLevel && unlockedLevel < MISSIONS.length) {
        setUnlockedLevel(prev => prev + 1);
      }
      setScreen('dashboard');
    } else {
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 500);
    }
  };

  // 현재 활성화된 미션 데이터
  const activeMission = MISSIONS.find(m => m.id === activeMissionId);
  const currentHintLevel = activeMissionId ? (hintLevels[activeMissionId] || 0) : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans overflow-x-hidden">
      <AnimatePresence mode="wait">
        
        {/* 화면 1: 인트로 페이지 */}
        {screen === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center min-h-screen p-6"
          >
            <ShieldAlert className="w-24 h-24 text-fuchsia-500 mb-6 drop-shadow-[0_0_15px_rgba(217,70,239,0.5)]" />
            <h1 className="text-4xl font-black mb-2 tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
              SYSTEM BREACH
            </h1>
            <p className="text-slate-400 text-center mb-12 max-w-sm">
              보안 시스템이 다운되었습니다.<br/>60분 이내에 모든 권한을 복구하지 않으면<br/>데이터가 영구 삭제됩니다.
            </p>
            <button
              onClick={() => setScreen('dashboard')}
              className="px-8 py-4 bg-transparent border-2 border-cyan-400 text-cyan-400 font-bold rounded shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_25px_rgba(34,211,238,0.6)] transition-all uppercase tracking-widest"
            >
              시스템 접속 시작
            </button>
          </motion.div>
        )}

        {/* 화면 2: 메인 대시보드 */}
        {screen === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="p-6 max-w-md mx-auto min-h-screen"
          >
            <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 uppercase tracking-widest">Time Remaining</span>
                <div className="flex items-center text-cyan-400 text-3xl font-mono font-bold drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
                  <Clock className="w-6 h-6 mr-2" />
                  {formatTime(timeLeft)}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex justify-between text-xs text-fuchsia-400 mb-2">
                <span>SYSTEM RECOVERY</span>
                <span>{progressPercentage}%</span>
              </div>
              <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.5)]"
                />
              </div>
            </div>

            <div className="space-y-4">
              {MISSIONS.map((mission) => {
                const isUnlocked = mission.id <= unlockedLevel;
                const isCompleted = mission.id < unlockedLevel;

                return (
                  <motion.div
                    key={mission.id}
                    whileTap={isUnlocked ? { scale: 0.98 } : {}}
                    onClick={() => openMission(mission.id)}
                    className={`p-4 rounded-lg border relative overflow-hidden cursor-pointer transition-colors ${
                      isCompleted 
                        ? 'bg-slate-900 border-cyan-500/30 text-slate-300' 
                        : isUnlocked 
                          ? 'bg-slate-800 border-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]' 
                          : 'bg-slate-900/50 border-slate-800 text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-mono mb-1 block">MISSION 0{mission.id}</span>
                        <h3 className={`font-bold ${isUnlocked && !isCompleted ? 'text-cyan-400' : ''}`}>
                          {mission.title}
                        </h3>
                      </div>
                      {isCompleted ? (
                        <Unlock className="w-5 h-5 text-cyan-500" />
                      ) : isUnlocked ? (
                        <AlertCircle className="w-5 h-5 text-fuchsia-500 animate-pulse" />
                      ) : (
                        <Lock className="w-5 h-5 text-slate-700" />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* 화면 3: 미션 상세 페이지 */}
        {screen === 'mission' && activeMission && (
          <motion.div
            key="mission"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="p-6 max-w-md mx-auto min-h-screen flex flex-col"
          >
            <button 
              onClick={() => setScreen('dashboard')}
              className="flex items-center text-slate-400 hover:text-cyan-400 mb-6 transition-colors w-fit"
            >
              <ChevronLeft className="w-5 h-5 mr-1" /> Back to Dashboard
            </button>

            <div className="flex-1">
              <span className="text-cyan-400 text-xs font-mono tracking-widest block mb-2">
                MISSION 0{activeMission.id}
              </span>
              <h2 className="text-2xl font-bold mb-4">{activeMission.title}</h2>
              <p className="text-slate-300 mb-8 leading-relaxed bg-slate-900 p-4 rounded border border-slate-800">
                {activeMission.description}
              </p>

              {/* 힌트 섹션 */}
              <div className="mb-8 space-y-3">
                {currentHintLevel >= 1 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-3 bg-slate-800 border-l-2 border-fuchsia-500 text-sm">
                    {activeMission.hints[0]}
                  </motion.div>
                )}
                {currentHintLevel >= 2 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-3 bg-slate-800 border-l-2 border-fuchsia-500 text-sm">
                    {activeMission.hints[1]}
                  </motion.div>
                )}
                {currentHintLevel >= 3 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-3 bg-cyan-950 border border-cyan-500 text-cyan-400 text-sm text-center font-bold tracking-widest">
                    정답: {activeMission.answer}
                  </motion.div>
                )}

                {currentHintLevel < 3 && (
                  <button 
                    onClick={revealNextHint}
                    className="w-full py-3 border border-slate-700 text-slate-400 rounded hover:bg-slate-800 hover:text-white transition-colors text-sm"
                  >
                    {currentHintLevel === 0 ? "첫 번째 힌트 요청" : currentHintLevel === 1 ? "두 번째 힌트 요청" : "정답 확인 (패널티 발생)"}
                  </button>
                )}
              </div>
            </div>

            {/* 정답 입력 섹션 */}
            <div className="mt-auto pt-6 border-t border-slate-800">
              <label className="block text-xs text-slate-500 mb-2 uppercase">Enter Authorization Code</label>
              <div className="flex gap-2">
                <motion.input
                  animate={errorShake ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  type="text"
                  value={answerInput}
                  onChange={(e) => setAnswerInput(e.target.value)}
                  placeholder="CODE..."
                  className="flex-1 bg-slate-900 border border-slate-700 rounded px-4 py-3 text-cyan-400 font-mono uppercase focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all"
                  onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
                />
                <button 
                  onClick={checkAnswer}
                  className="px-6 bg-cyan-500 text-slate-950 font-bold rounded hover:bg-cyan-400 transition-colors"
                >
                  <KeyRound className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
