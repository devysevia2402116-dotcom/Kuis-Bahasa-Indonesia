import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, CheckCircle, XCircle, Trophy, BookOpen, Volume2, VolumeX, Home } from 'lucide-react';

const QUESTIONS = [
  { correct: "Apotek", incorrect: "Apotik", explanation: "Berasal dari kata apoteker." },
  { correct: "Praktik", incorrect: "Praktek", explanation: "Sesuai KBBI, diakhiri -tik." },
  { correct: "Risiko", incorrect: "Resiko", explanation: "Diserap dari bahasa Belanda 'risico'." },
  { correct: "Karier", incorrect: "Karir", explanation: "Diserap dari bahasa Belanda 'carriere'." },
  { correct: "Zaman", incorrect: "Jaman", explanation: "Menggunakan huruf Z." },
  { correct: "Napas", incorrect: "Nafas", explanation: "Menggunakan huruf P." },
  { correct: "Silakan", incorrect: "Silahkan", explanation: "Kata dasar 'sila', tanpa H." },
  { correct: "Sekadar", incorrect: "Sekedar", explanation: "Kata dasar 'kadar'." },
  { correct: "Mengubah", incorrect: "Merubah", explanation: "Imbuhan me- + ubah." },
  { correct: "Aktivitas", incorrect: "Aktifitas", explanation: "Serapan dari activity." },
  { correct: "Antre", incorrect: "Antri", explanation: "Kata dasar 'antre'." },
  { correct: "Nasihat", incorrect: "Nasehat", explanation: "Menggunakan huruf I." },
  { correct: "Ijazah", incorrect: "Ijasah", explanation: "Menggunakan huruf Z." },
  { correct: "Izin", incorrect: "Ijin", explanation: "Menggunakan huruf Z." },
  { correct: "Jadwal", incorrect: "Jadual", explanation: "Menggunakan huruf W." },
  { correct: "Kualitas", incorrect: "Kwalitas", explanation: "Menggunakan U, bukan W." },
  { correct: "Kuitansi", incorrect: "Kwitansi", explanation: "Menggunakan U, bukan W." },
  { correct: "Miliar", incorrect: "Milyar", explanation: "Menggunakan I, bukan Y." },
  { correct: "November", incorrect: "Nopember", explanation: "Menggunakan V, bukan P." },
  { correct: "Provinsi", incorrect: "Propinsi", explanation: "Menggunakan V, bukan P." }
];

export default function KuisBahasa() {
  const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'end'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState([]);
  
  // Audio Refs
  const audioRef = useRef(null);
  const correctSfxRef = useRef(null);
  const incorrectSfxRef = useRef(null);
  
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // Bantuan fungsi acak posisi jawaban
  const shuffleOptions = (question) => {
    const options = [question.correct, question.incorrect];
    return options.sort(() => Math.random() - 0.5);
  };

  // Fungsi Mulai Game
  const startGame = () => {
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setShuffledOptions(shuffleOptions(QUESTIONS[0]));
    setShowFeedback(false);
  };

  // Toggle Musik
  const toggleMusic = () => {
    if (isMusicPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsMusicPlaying(!isMusicPlaying);
  };

  // Kembali ke halaman awal
  const goHome = () => {
    setGameState('start');
    setScore(0);
    setCurrentQuestionIndex(0);
    setShowFeedback(false);
  };

  const handleAnswer = (selectedWord) => {
    const currentQuestion = QUESTIONS[currentQuestionIndex];
    const isCorrect = selectedWord === currentQuestion.correct;
    
    setIsAnswerCorrect(isCorrect);
    
    // Mainkan efek suara
    if (isCorrect) {
      setScore((prev) => prev + 1);
      if (correctSfxRef.current) {
        correctSfxRef.current.currentTime = 0;
        correctSfxRef.current.play().catch(e => console.log("SFX error:", e));
      }
    } else {
      if (incorrectSfxRef.current) {
        incorrectSfxRef.current.currentTime = 0;
        incorrectSfxRef.current.play().catch(e => console.log("SFX error:", e));
      }
    }
    
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    setShowFeedback(false);
    const nextIndex = currentQuestionIndex + 1;
    
    if (nextIndex < QUESTIONS.length) {
      setCurrentQuestionIndex(nextIndex);
      setShuffledOptions(shuffleOptions(QUESTIONS[nextIndex]));
    } else {
      setGameState('end');
    }
  };

  const getEndMessage = () => {
    if (score >= 18) return "Kera Ngalam Ahli Bahasa! 🏆";
    if (score >= 12) return "Hebat! Tinggal poles dikit lagi! ✨";
    return "Waktunya main ke Perpus Smandat buat baca KBBI! 📚";
  };

  // --- KOMPONEN LAYAR MULAI ---
  const renderStartScreen = () => (
    <div className="flex flex-col items-center justify-center h-full text-center space-y-8 animate-in fade-in zoom-in duration-500 py-10">
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg leading-tight">
          Kuis Benar-Salah <br/> Berbahasa Indonesia
        </h1>
        <p className="text-blue-200 text-lg max-w-md mx-auto">
          Uji kemampuanmu memilih kata baku yang tepat sesuai KBBI. Siap buktikan kalau kamu peduli dengan bahasa?
        </p>
      </div>
      <button 
        onClick={startGame}
        className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-blue-900 bg-yellow-400 rounded-full overflow-hidden transition-all hover:scale-105 hover:bg-yellow-300 shadow-[0_0_40px_rgba(250,204,21,0.4)]"
      >
        <span className="mr-2 text-xl">Mulai Kuis</span>
        <Play fill="currentColor" className="group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );

  // --- KOMPONEN LAYAR BERMAIN ---
  const renderGameScreen = () => {
    const currentQuestion = QUESTIONS[currentQuestionIndex];

    return (
      <div className="flex flex-col items-center justify-center h-full w-full max-w-2xl mx-auto space-y-8 relative">
        
        {/* Header Status */}
        <div className="flex justify-between w-full text-blue-100 font-semibold text-lg px-4">
          <div className="bg-blue-800/50 px-4 py-2 rounded-xl backdrop-blur-sm border border-blue-700/50">
            Soal {currentQuestionIndex + 1} / {QUESTIONS.length}
          </div>
          <div className="bg-blue-800/50 px-4 py-2 rounded-xl backdrop-blur-sm border border-blue-700/50 flex items-center gap-2">
            <Trophy size={20} className="text-yellow-400" />
            Skor: {score}
          </div>
        </div>

        {/* Pertanyaan */}
        <div className="text-center space-y-4 my-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Mana penulisan yang benar?
          </h2>
          <p className="text-blue-300 text-sm">Pilih satu kata yang menurutmu paling baku</p>
        </div>

        {/* Pilihan Jawaban (Kartu) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full px-4">
          {shuffledOptions.map((option, index) => (
            <button
              key={index}
              disabled={showFeedback}
              onClick={() => handleAnswer(option)}
              className="bg-white/10 hover:bg-white/20 border-2 border-white/20 hover:border-yellow-400 rounded-2xl p-8 text-3xl font-bold text-white transition-all transform hover:scale-105 hover:-translate-y-1 shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {option}
            </button>
          ))}
        </div>

        {/* Modal Feedback (Muncul saat jawaban dipilih) */}
        {showFeedback && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-blue-950/80 backdrop-blur-md rounded-3xl animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl transform transition-all scale-100 animate-in zoom-in-95">
              <div className="flex justify-center mb-4">
                {isAnswerCorrect ? (
                  <div className="bg-green-100 text-green-600 p-4 rounded-full animate-bounce">
                    <CheckCircle size={48} />
                  </div>
                ) : (
                  <div className="bg-red-100 text-red-600 p-4 rounded-full animate-bounce">
                    <XCircle size={48} />
                  </div>
                )}
              </div>
              
              <h3 className={`text-2xl font-bold mb-2 ${isAnswerCorrect ? 'text-green-600' : 'text-red-600'}`}>
                {isAnswerCorrect ? "Benar Sekali! 🎉" : "Kurang Tepat 😅"}
              </h3>
              
              <div className="bg-blue-50 text-blue-900 p-4 rounded-xl mb-6 text-sm leading-relaxed border border-blue-100">
                <p>
                  Kata yang baku adalah <strong>{currentQuestion.correct}</strong>.
                </p>
                <p className="mt-2 italic text-gray-600">
                  {currentQuestion.explanation}
                </p>
              </div>
              
              <button
                onClick={nextQuestion}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-lg active:scale-95 text-lg"
              >
                {currentQuestionIndex === QUESTIONS.length - 1 ? "Lihat Hasil" : "Lanjut ke Soal Berikutnya"}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  // --- KOMPONEN LAYAR AKHIR ---
  const renderEndScreen = () => (
    <div className="flex flex-col items-center justify-center h-full text-center space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="relative">
        <Trophy size={100} className="text-yellow-400 mx-auto drop-shadow-[0_0_30px_rgba(250,204,21,0.5)]" />
      </div>
      
      <div className="space-y-4">
        <h2 className="text-4xl font-extrabold text-white">Kuis Selesai!</h2>
        <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md inline-block">
          <p className="text-blue-200 text-lg mb-2">Skor Akhir Kamu</p>
          <p className="text-6xl font-black text-yellow-400">
            {score} <span className="text-3xl text-blue-200">/ {QUESTIONS.length}</span>
          </p>
        </div>
        <p className="text-2xl font-semibold text-white mt-4 max-w-md mx-auto leading-relaxed">
          {getEndMessage()}
        </p>
      </div>

      <button 
        onClick={startGame}
        className="group flex items-center justify-center px-8 py-4 font-bold text-white bg-blue-600 rounded-full overflow-hidden transition-all hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:scale-105"
      >
        <RotateCcw className="mr-2 group-hover:-rotate-180 transition-transform duration-500" />
        <span className="text-xl">Main Lagi</span>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-4 md:p-8 font-sans selection:bg-yellow-400 selection:text-blue-900">
      {/* Ornamen Latar Belakang */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Kontainer Utama (Rasio A4 Portrait) */}
      <div 
        className="relative z-10 w-full mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        style={{ maxWidth: '800px', minHeight: '90vh', aspectRatio: '1 / 1.414' }}
      >
        
        {/* Header dengan Logo UM, SMAN 10, dan Navigasi */}
        <div className="flex justify-between items-center p-4 border-b border-white/10 bg-blue-950/40">
          <div className="flex items-center gap-3">
            <img src="https://imgur.com/DXtf22M.png" alt="Logo UM" className="w-12 h-12 rounded-full border-2 border-white/20 shadow-md object-contain bg-white" />
            <img src="https://imgur.com/reGCmD9.png" alt="Logo SMAN 10" className="w-12 h-12 rounded-full shadow-md object-contain bg-white" />
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={toggleMusic}
              className="p-2 bg-blue-800/60 hover:bg-yellow-500 hover:text-blue-900 text-yellow-400 rounded-full transition-colors border border-blue-600/50 shadow-sm"
              title="Play/Pause Music"
            >
              {isMusicPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
            <button 
              onClick={goHome}
              className="p-2 bg-blue-800/60 hover:bg-red-500 hover:text-white text-blue-200 rounded-full transition-colors border border-blue-600/50 shadow-sm"
              title="Kembali ke Awal"
            >
              <Home size={20} />
            </button>
          </div>
        </div>

        {/* Audio Elements */}
        <audio 
          ref={audioRef} 
          loop 
          src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3"
        />
        <audio 
          ref={correctSfxRef} 
          src="https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3" 
        />
        <audio 
          ref={incorrectSfxRef} 
          src="https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3" 
        />

        {/* Area Konten Utama */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 flex items-center justify-center no-scrollbar">
          {gameState === 'start' && renderStartScreen()}
          {gameState === 'playing' && renderGameScreen()}
          {gameState === 'end' && renderEndScreen()}
        </div>

      </div>
      
      {/* Footer / Credit */}
      <div className="fixed bottom-4 left-0 w-full text-center text-blue-300/50 text-xs z-0 pointer-events-none">
        © 2026 Kolaborasi Digital UM & SMAN 10 Malang
      </div>
    </div>
  );
}
