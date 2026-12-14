import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  X,
  Play,
  RotateCcw,
  Zap,
  Award,
  Sparkles,
  Volume2,
  VolumeX,
  Trophy,
  CheckCircle2,
  AlertTriangle,
  Gift,
  Clock,
  Flame,
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface BatteryGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyRewardDiscount: (code: string, percent: number) => void;
}

// Device scenario data for Mode 1: Device Rescue
interface DeviceScenario {
  id: string;
  name: string;
  category: string;
  icon: string;
  urgentQuote: string;
  requiredBatteryId: string;
  requiredBatteryName: string;
  hint: string;
  voltage: string;
  successEffect: {
    title: string;
    description: string;
    badge: string;
  };
}

const DEVICE_SCENARIOS: DeviceScenario[] = [
  {
    id: 'smartkey-honda',
    name: 'Smartkey Xe Honda SH',
    category: 'Chìa khóa thông minh',
    icon: '🔑',
    urgentQuote: 'Xe đỗ ở hầm tối, bấm remote không kêu bíp bíp, sắp trễ giờ hẹn!',
    requiredBatteryId: 'cr2032',
    requiredBatteryName: 'Pin Cúc Áo CR2032 3V',
    hint: 'Pin cúc áo Lithium 3V mỏng dẹt, đường kính 20mm',
    voltage: '3.0V',
    successEffect: {
      title: 'Bíp bíp! Đèn xi nhan chớp sáng',
      description: 'Khởi động xe máy thành công ngay lần vặn núm đầu tiên!',
      badge: '🚗 ĐÃ MỞ KHÓA'
    }
  },
  {
    id: 'smartlock-home',
    name: 'Khóa Cửa Vân Tay Kaadas',
    category: 'An ninh gia đình',
    icon: '🚪',
    urgentQuote: 'Đèn đỏ nhấp nháy liên tục, cả nhà đi làm về đứng ngoài cửa!',
    requiredBatteryId: 'aa',
    requiredBatteryName: 'Pin Tiểu AA Ultra Alkaline 1.5V',
    hint: 'Pin trụ kiềm 1.5V phổ biến nhất, khay 4 viên',
    voltage: '1.5V (x4)',
    successEffect: {
      title: 'Ting ting! Cửa đã mở',
      description: 'Chốt điện tử nhả êm ru, bảo vệ khóa chống chảy nước 10 năm!',
      badge: '🛡️ AN TOÀN'
    }
  },
  {
    id: 'motorcycle-lead',
    name: 'Xe Máy Honda Lead 125cc',
    category: 'Phương tiện đi lại',
    icon: '🏍️',
    urgentQuote: 'Bấm nút đề chỉ nghe tạch tạch, đồng hồ điện tử chập chờn!',
    requiredBatteryId: 'accu-12v-5ah',
    requiredBatteryName: 'Bình Ắc Quy Khô VRLA 12V-5Ah',
    hint: 'Bình ắc quy kín khí AGM 12V chuyên dụng xe ga',
    voltage: '12.0V',
    successEffect: {
      title: 'Vrooom! Động cơ nổ êm ái',
      description: 'Dòng phóng CCA cực mạnh, đề máy ngọt lịm một chạm!',
      badge: '⚡ ĐÃ NỔ MÁY'
    }
  },
  {
    id: 'remote-tv',
    name: 'Remote Tivi & Điều Hòa',
    category: 'Thiết bị nghe nhìn',
    icon: '📺',
    urgentQuote: 'Trận chung kết bóng đá sắp bắt đầu mà điều khiển liệt nút!',
    requiredBatteryId: 'aaa',
    requiredBatteryName: 'Pin Đũa AAA Alkaline 1.5V',
    hint: 'Pin trụ thon nhỏ 1.5V chuyên cho điều khiển từ xa',
    voltage: '1.5V',
    successEffect: {
      title: 'Kênh truyền hình đã bật!',
      description: 'Tín hiệu hồng ngoại xa 10 mét, xuyên tường cực nhạy!',
      badge: '📺 ĐÃ BẬT TV'
    }
  },
  {
    id: 'gas-stove',
    name: 'Bếp Gas Âm Rinnai / Paloma',
    category: 'Nhà bếp gia đình',
    icon: '🔥',
    urgentQuote: 'Đang nấu dở bữa cơm tối, vặn núm bếp không thấy đánh lửa IC!',
    requiredBatteryId: 'd',
    requiredBatteryName: 'Pin Đại Size D Ultra 1.5V',
    hint: 'Pin đại cỡ to bự dưới gầm bếp gas, đường kính 34mm',
    voltage: '1.5V',
    successEffect: {
      title: 'Tạch tạch bùng! Lửa xanh ngút ngàn',
      description: 'Đánh lửa IC nhạy bén, đun nấu ngon lành bền bỉ 2 năm!',
      badge: '🍲 LỬA XANH BẾP'
    }
  },
  {
    id: 'mic-karaoke',
    name: 'Micro Karaoke Không Dây',
    category: 'Giải trí & Âm thanh',
    icon: '🎤',
    urgentQuote: 'Khách đang hào hứng hát nốt nốt cao thì micro tịt tiếng!',
    requiredBatteryId: '9v',
    requiredBatteryName: 'Pin Vuông 9V Ultra Heavy Duty',
    hint: 'Pin hình hộp chữ nhật với 2 chấu bấm âm dương trên đầu',
    voltage: '9.0V',
    successEffect: {
      title: 'Alo 1, 2, 3, 4! Âm thanh vang dội',
      description: 'Sóng micro căng đét không rè, hát liền tù tì 8 tiếng!',
      badge: '🎵 ÂM VANG'
    }
  },
  {
    id: 'flashlight-18650',
    name: 'Đèn Pin Siêu Sáng Dã Ngoại',
    category: 'Chiếu sáng & Phượt',
    icon: '🔦',
    urgentQuote: 'Đang đi cắm trại trong rừng tối mịt, đèn nhấp nháy cạn nguồn!',
    requiredBatteryId: '18650',
    requiredBatteryName: 'Cell Pin Sạc Li-ion 18650 3.7V',
    hint: 'Pin sạc Li-ion cỡ 18x65mm dung lượng cao 3,500mAh',
    voltage: '3.7V',
    successEffect: {
      title: 'Chiếu xa 500m sáng như ban ngày',
      description: 'Ánh sáng gom cực mạnh, sẵn sàng cho mọi chuyến phượt đêm!',
      badge: '🌟 SÁNG RỰC'
    }
  },
  {
    id: 'watch-wrist',
    name: 'Đồng Hồ Đeo Tay Seiko / Citizen',
    category: 'Phụ kiện thời trang',
    icon: '⌚',
    urgentQuote: 'Kim giây đứng im, chuẩn bị đi phỏng vấn mà đồng hồ đứng bánh!',
    requiredBatteryId: 'sr626sw',
    requiredBatteryName: 'Pin Oxit Bạc SR626SW (377) 1.55V',
    hint: 'Pin nút nhỏ li ti chuyên đồng hồ cơ Quartz, điện áp chuẩn 1.55V',
    voltage: '1.55V',
    successEffect: {
      title: 'Tích tắc tích tắc! Kim chạy chuẩn xác',
      description: 'Độ chính xác chuẩn Thụy Sĩ/Nhật Bản, chạy liên tục 3 năm!',
      badge: '⏱️ CHUẨN XÁC'
    }
  },
  {
    id: 'roller-door',
    name: 'Remote Cửa Cuốn Austdoor',
    category: 'Cửa cuốn & Chuông',
    icon: '🔔',
    urgentQuote: 'Trời đổ mưa to, bấm điều khiển cửa cuốn từ xe không mở!',
    requiredBatteryId: 'a23',
    requiredBatteryName: 'Pin 12V Mini A23 (23A)',
    hint: 'Pin trụ 12V kích thước ngắn mini chuyên cho remote cửa cuốn',
    voltage: '12.0V',
    successEffect: {
      title: 'Rèm cửa cuốn đang mở lên!',
      description: 'Sóng xuyên tường tầm xa 50 mét, bấm đâu mở đó!',
      badge: '🏠 CỬA ĐÃ MỞ'
    }
  }
];

// Battery options available on the player's shelf
interface BatteryOption {
  id: string;
  name: string;
  code: string;
  voltage: string;
  type: string;
  colorClass: string;
  accentClass: string;
}

const BATTERY_SHELF: BatteryOption[] = [
  {
    id: 'aa',
    name: 'Pin Tiểu AA',
    code: 'LR6 • 1.5V',
    voltage: '1.5V',
    type: 'Alkaline',
    colorClass: 'from-amber-500 to-amber-700 text-amber-100',
    accentClass: 'border-amber-400 bg-amber-500/20 text-amber-300'
  },
  {
    id: 'aaa',
    name: 'Pin Đũa AAA',
    code: 'LR03 • 1.5V',
    voltage: '1.5V',
    type: 'Alkaline',
    colorClass: 'from-sky-500 to-blue-700 text-sky-100',
    accentClass: 'border-sky-400 bg-sky-500/20 text-sky-300'
  },
  {
    id: 'cr2032',
    name: 'Cúc Áo CR2032',
    code: 'Lithium 3V',
    voltage: '3.0V',
    type: 'Coin Cell',
    colorClass: 'from-slate-400 to-slate-700 text-white',
    accentClass: 'border-slate-300 bg-slate-500/20 text-slate-200'
  },
  {
    id: 'accu-12v-5ah',
    name: 'Ắc Quy 12V-5Ah',
    code: 'VRLA AGM',
    voltage: '12.0V',
    type: 'Ắc Quy Khô',
    colorClass: 'from-red-600 to-red-900 text-white',
    accentClass: 'border-red-400 bg-red-500/20 text-red-300'
  },
  {
    id: 'd',
    name: 'Pin Đại Size D',
    code: 'LR20 • 1.5V',
    voltage: '1.5V',
    type: 'Bếp Gas',
    colorClass: 'from-orange-500 to-amber-800 text-orange-100',
    accentClass: 'border-orange-400 bg-orange-500/20 text-orange-300'
  },
  {
    id: '9v',
    name: 'Pin Vuông 9V',
    code: '6LR61 • 9V',
    voltage: '9.0V',
    type: 'Micro / Vạn Năng',
    colorClass: 'from-emerald-600 to-teal-900 text-emerald-100',
    accentClass: 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
  },
  {
    id: '18650',
    name: 'Pin Sạc 18650',
    code: 'Li-ion 3.7V',
    voltage: '3.7V',
    type: 'Đèn Pin / Sạc',
    colorClass: 'from-violet-600 to-purple-900 text-violet-100',
    accentClass: 'border-violet-400 bg-violet-500/20 text-violet-300'
  },
  {
    id: 'sr626sw',
    name: 'Đồng Hồ SR626SW',
    code: 'Silver 1.55V',
    voltage: '1.55V',
    type: 'Oxit Bạc',
    colorClass: 'from-cyan-500 to-cyan-800 text-cyan-100',
    accentClass: 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
  },
  {
    id: 'a23',
    name: 'Pin Cửa Cuốn A23',
    code: '12V Mini',
    voltage: '12.0V',
    type: 'Cửa Cuốn',
    colorClass: 'from-yellow-500 to-yellow-800 text-yellow-100',
    accentClass: 'border-yellow-400 bg-yellow-500/20 text-yellow-300'
  }
];

// Simple Web Audio Sound Synthesizer (No external asset dependency)
class SoundFX {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  constructor() {
    // Lazy init on first user interaction
  }

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  playClick() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch {}
  }

  playSuccess() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.18, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.06 + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.2);
      });
    } catch {}
  }

  playError() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(120, this.ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.25);
    } catch {}
  }

  playCombo() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const freqs = [880, 1174, 1480, 1760];
      freqs.forEach((f, i) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + i * 0.04);
        gain.gain.setValueAtTime(0.2, now + i * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.04 + 0.15);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(now + i * 0.04);
        osc.stop(now + i * 0.04 + 0.15);
      });
    } catch {}
  }

  playFanfare() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const song = [
        { f: 523.25, d: 0.15 },
        { f: 659.25, d: 0.15 },
        { f: 783.99, d: 0.15 },
        { f: 1046.5, d: 0.4 }
      ];
      let offset = 0;
      song.forEach(s => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(s.f, now + offset);
        gain.gain.setValueAtTime(0.25, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.01, now + offset + s.d);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(now + offset);
        osc.stop(now + offset + s.d);
        offset += s.d * 0.8;
      });
    } catch {}
  }
}

const sfx = new SoundFX();

export const BatteryGameModal: React.FC<BatteryGameModalProps> = ({
  isOpen,
  onClose,
  onApplyRewardDiscount
}) => {
  // Game states: 'idle' | 'playing' | 'gameover'
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(45);
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState<number>(0);
  const [isSoundMuted, setIsSoundMuted] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | null;
    message: string;
    detail?: string;
  }>({ type: null, message: '' });
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // High score in local storage
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return parseInt(localStorage.getItem('hbattery_game_highscore') || '0', 10);
    } catch {
      return 0;
    }
  });

  // Randomized scenarios deck
  const [shuffledDeck, setShuffledDeck] = useState<DeviceScenario[]>([]);

  // Timer Ref
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sound mute state
  useEffect(() => {
    sfx.enabled = !isSoundMuted;
  }, [isSoundMuted]);

  // Current active scenario
  const currentScenario = useMemo(() => {
    if (!shuffledDeck.length) return DEVICE_SCENARIOS[0];
    return shuffledDeck[currentScenarioIndex % shuffledDeck.length];
  }, [shuffledDeck, currentScenarioIndex]);

  // Start new game
  const startGame = () => {
    sfx.playClick();
    // Shuffle scenarios
    const shuffled = [...DEVICE_SCENARIOS].sort(() => Math.random() - 0.5);
    setShuffledDeck(shuffled);
    setCurrentScenarioIndex(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setTimeLeft(45);
    setFeedback({ type: null, message: '' });
    setGameState('playing');
  };

  // Timer tick
  useEffect(() => {
    if (gameState === 'playing') {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleGameOver();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, score]);

  const handleGameOver = () => {
    setGameState('gameover');
    sfx.playFanfare();
    if (score > highScore) {
      setHighScore(score);
      try {
        localStorage.setItem('hbattery_game_highscore', score.toString());
      } catch {}
    }
  };

  // Check answer
  const handleSelectBattery = (batteryId: string) => {
    if (gameState !== 'playing') return;

    if (batteryId === currentScenario.requiredBatteryId) {
      // Correct!
      const newCombo = combo + 1;
      setCombo(newCombo);
      if (newCombo > maxCombo) setMaxCombo(newCombo);

      // Score calculation: base 100 + 25 per combo
      const addedPoints = 100 + (newCombo - 1) * 35;
      setScore(prev => prev + addedPoints);

      // Add 2 bonus seconds for speed
      setTimeLeft(prev => Math.min(60, prev + 2));

      if (newCombo % 3 === 0) {
        sfx.playCombo();
      } else {
        sfx.playSuccess();
      }

      setFeedback({
        type: 'success',
        message: currentScenario.successEffect.title,
        detail: `+${addedPoints} điểm • ${currentScenario.successEffect.description}`
      });

      // Move to next scenario after short visual punch
      setTimeout(() => {
        setCurrentScenarioIndex(prev => prev + 1);
        setFeedback({ type: null, message: '' });
      }, 700);

    } else {
      // Wrong!
      sfx.playError();
      setCombo(0);
      setTimeLeft(prev => Math.max(1, prev - 3)); // -3 seconds penalty

      setFeedback({
        type: 'error',
        message: 'Lắp sai loại pin rồi!',
        detail: `Thiết bị này ${currentScenario.hint}. Đã trừ -3s thời gian.`
      });

      setTimeout(() => {
        setFeedback({ type: null, message: '' });
      }, 900);
    }
  };

  // Determine reward tier based on score
  const rewardTier = useMemo(() => {
    if (score >= 1000) {
      return {
        title: 'Đại Sư Năng Lượng HBattery',
        discountCode: 'HBATTERY_MASTER_15',
        discountPercent: 15,
        badgeColor: 'bg-amber-400 text-slate-950',
        quote: 'Kỷ lục xuất sắc! Bạn đã giải cứu toàn bộ thiết bị thành phố một cách hoàn hảo.'
      };
    } else if (score >= 600) {
      return {
        title: 'Chuyên Gia Lắp Pin',
        discountCode: 'HBATTERY_HERO_10',
        discountPercent: 10,
        badgeColor: 'bg-sky-400 text-slate-950',
        quote: 'Rất cừ khôi! Bạn rất am hiểu về các thông số pin và ắc quy.'
      };
    } else if (score >= 300) {
      return {
        title: 'Thợ Pin Nghiệp Dư',
        discountCode: 'HBATTERY_HERO_5',
        discountPercent: 5,
        badgeColor: 'bg-emerald-400 text-slate-950',
        quote: 'Khởi đầu tuyệt vời! Đã giải cứu được nhiều thiết bị quan trọng.'
      };
    }
    return null;
  }, [score]);

  const handleApplyReward = (code: string, percent: number) => {
    sfx.playClick();
    onApplyRewardDiscount(code, percent);
    setCopiedCode(code);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] text-white">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-950/60 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-400/30">
              <Zap className="w-5 h-5 fill-sky-400 animate-pulse" />
            </span>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-black">
                <span>Thử Thách Năng Lượng</span>
                <span className="text-sky-400">• HBattery Hero</span>
              </div>
              <div className="text-[11px] text-slate-400">
                Lắp đúng pin giải cứu thiết bị • Rinh mã giảm giá đến 15%
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSoundMuted(!isSoundMuted)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
              title={isSoundMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            >
              {isSoundMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Game Main Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">

          {/* 1. START / IDLE SCREEN */}
          {gameState === 'idle' && (
            <div className="text-center py-6 sm:py-8 px-2 space-y-6">
              <div className="relative inline-block mx-auto">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-linear-to-tr from-sky-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-sky-500/20 ring-4 ring-sky-400/30 mx-auto">
                  <Zap className="w-12 h-12 text-white fill-white" />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 fill-slate-950" />
                  MỚI
                </div>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Giải Cứu Thiết Bị • Lắp Pin Siêu Tốc
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto mt-2 leading-relaxed">
                  Các thiết bị quan trọng quanh ta đang cạn sạch năng lượng! Hãy chọn chuẩn mã pin hoặc ắc quy tương thích nhanh nhất có thể.
                </p>
              </div>

              {/* Rewards preview banner */}
              <div className="grid grid-cols-3 gap-2.5 max-w-lg mx-auto bg-slate-800/60 p-3 rounded-2xl border border-slate-700/60">
                <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-center">
                  <div className="text-amber-400 font-black text-xs sm:text-sm">300 ĐIỂM</div>
                  <div className="text-[11px] text-slate-300 font-bold mt-0.5">Giảm 5%</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-center">
                  <div className="text-sky-400 font-black text-xs sm:text-sm">600 ĐIỂM</div>
                  <div className="text-[11px] text-slate-300 font-bold mt-0.5">Giảm 10%</div>
                </div>
                <div className="p-2.5 rounded-xl bg-linear-to-b from-sky-900/40 to-indigo-900/40 border border-sky-500/40 text-center">
                  <div className="text-emerald-400 font-black text-xs sm:text-sm">1,000 ĐIỂM</div>
                  <div className="text-[11px] text-amber-300 font-bold mt-0.5">Giảm 15% VIP</div>
                </div>
              </div>

              {/* Highscore stat */}
              {highScore > 0 && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-xs text-amber-300 font-bold">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Kỷ lục của bạn: {highScore} điểm</span>
                </div>
              )}

              <div>
                <button
                  onClick={startGame}
                  className="px-8 py-3.5 rounded-2xl bg-linear-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-950 font-black text-sm sm:text-base shadow-lg shadow-sky-500/30 ring-2 ring-sky-300 flex items-center gap-2 mx-auto transition-all transform hover:scale-105 cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-slate-950" />
                  <span>BẮT ĐẦU CHƠI NGAY (45 GIÂY)</span>
                </button>
              </div>
            </div>
          )}

          {/* 2. PLAYING SCREEN */}
          {gameState === 'playing' && (
            <div className="space-y-4">
              
              {/* Top HUD: Score, Timer, Combo */}
              <div className="grid grid-cols-3 gap-2 bg-slate-950/80 p-3 rounded-2xl border border-slate-800">
                <div className="text-center">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Điểm số</div>
                  <div className="text-xl sm:text-2xl font-black text-sky-400 tabular-nums">{score}</div>
                </div>
                
                <div className="text-center border-x border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3 text-amber-400" />
                    Thời gian
                  </div>
                  <div className={`text-xl sm:text-2xl font-black tabular-nums ${
                    timeLeft <= 10 ? 'text-rose-400 animate-pulse' : 'text-amber-400'
                  }`}>
                    {timeLeft}s
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold flex items-center justify-center gap-1">
                    <Flame className="w-3 h-3 text-orange-400" />
                    Chuỗi
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-orange-400 tabular-nums">
                    {combo > 0 ? `x${combo}` : '0'}
                  </div>
                </div>
              </div>

              {/* Active Device Rescue Card */}
              <div className="relative bg-linear-to-b from-slate-800 to-slate-900 border-2 border-sky-500/40 rounded-3xl p-4 sm:p-5 shadow-xl overflow-hidden transition-all">
                
                {/* Visual Feedback Overlay */}
                {feedback.type && (
                  <div className={`absolute inset-0 z-10 flex flex-col items-center justify-center p-4 backdrop-blur-xs transition-all ${
                    feedback.type === 'success' ? 'bg-emerald-950/85' : 'bg-rose-950/85'
                  }`}>
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="w-12 h-12 text-emerald-400 animate-bounce mb-1" />
                    ) : (
                      <AlertTriangle className="w-12 h-12 text-rose-400 animate-shake mb-1" />
                    )}
                    <div className="text-base sm:text-lg font-black text-white text-center">
                      {feedback.message}
                    </div>
                    {feedback.detail && (
                      <div className="text-xs text-slate-200 mt-1 text-center font-medium">
                        {feedback.detail}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl sm:text-5xl p-2 rounded-2xl bg-slate-950/60 border border-slate-700 shadow-inner">
                      {currentScenario.icon}
                    </span>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-sky-400 tracking-wider bg-sky-950/80 px-2 py-0.5 rounded-md border border-sky-800">
                        {currentScenario.category}
                      </span>
                      <h4 className="text-lg sm:text-xl font-black text-white mt-0.5">
                        {currentScenario.name}
                      </h4>
                      <div className="text-xs text-amber-300 flex items-center gap-1 font-semibold">
                        <span>⚡ Điện áp yêu cầu: {currentScenario.voltage}</span>
                      </div>
                    </div>
                  </div>

                  <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-black px-2 py-1 rounded-full animate-pulse whitespace-nowrap">
                    CẦN CỨU GẤP
                  </span>
                </div>

                {/* Situation Quote */}
                <div className="mt-3.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-xs sm:text-sm text-slate-300 italic flex items-center gap-2">
                  <span className="text-sky-400 font-bold not-italic shrink-0">“</span>
                  <span>{currentScenario.urgentQuote}</span>
                  <span className="text-sky-400 font-bold not-italic shrink-0">”</span>
                </div>

                {/* Hint Bar */}
                <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400 px-1">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-sky-400" />
                    Gợi ý: {currentScenario.hint}
                  </span>
                  <span className="text-sky-400 tabular-nums font-bold">
                    #{currentScenarioIndex + 1}
                  </span>
                </div>
              </div>

              {/* Battery Shelf - Selection Options */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-sky-400" />
                    Chọn viên pin hoặc ắc quy để lắp vào khay:
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                  {BATTERY_SHELF.map(b => (
                    <button
                      key={b.id}
                      onClick={() => handleSelectBattery(b.id)}
                      className="group relative p-2.5 sm:p-3 rounded-2xl bg-slate-800/90 hover:bg-slate-750 border border-slate-700 hover:border-sky-400 text-left transition-all active:scale-95 shadow-md flex flex-col justify-between min-h-[78px] cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs sm:text-sm font-black text-white group-hover:text-sky-300 transition-colors truncate">
                            {b.name}
                          </span>
                          <span className={`text-[10px] tabular-nums font-bold px-1.5 py-0.2 rounded border ${b.accentClass}`}>
                            {b.voltage}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 tabular-nums mt-0.5">
                          {b.code}
                        </div>
                      </div>

                      <div className="mt-1 flex items-center justify-between text-[10px]">
                        <span className="text-slate-400 group-hover:text-slate-200">
                          {b.type}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* 3. GAME OVER SCREEN */}
          {gameState === 'gameover' && (
            <div className="text-center py-4 sm:py-6 px-2 space-y-5">
              <div className="w-20 h-20 rounded-3xl bg-linear-to-tr from-amber-500 to-orange-500 flex items-center justify-center shadow-xl shadow-amber-500/20 ring-4 ring-amber-400/30 mx-auto">
                <Trophy className="w-10 h-10 text-slate-950" />
              </div>

              <div>
                <span className="text-xs font-black uppercase text-amber-400 tracking-wider">
                  HẾT GIỜ • KẾT QUẢ THỬ THÁCH
                </span>
                <h3 className="text-3xl font-black text-white mt-1">
                  {score} Điểm
                </h3>
                <div className="text-xs text-slate-400 mt-1 flex items-center justify-center gap-3">
                  <span>Chuỗi cao nhất: <strong className="text-orange-400 tabular-nums">x{maxCombo}</strong></span>
                  <span>•</span>
                  <span>Kỷ lục cá nhân: <strong className="text-sky-400 tabular-nums">{highScore} điểm</strong></span>
                </div>
              </div>

              {/* Reward Unlock Card */}
              {rewardTier ? (
                <div className="max-w-md mx-auto p-4 rounded-3xl bg-linear-to-b from-slate-800 to-slate-900 border-2 border-emerald-400/50 shadow-xl text-left space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <Gift className="w-4 h-4" />
                      PHẦN THƯỞNG ĐÃ MỞ KHÓA
                    </span>
                    <span className={`text-xs font-black px-2.5 py-0.5 rounded-full ${rewardTier.badgeColor}`}>
                      GIẢM {rewardTier.discountPercent}%
                    </span>
                  </div>

                  <div>
                    <h5 className="text-base font-black text-white">
                      Danh hiệu: {rewardTier.title}
                    </h5>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      {rewardTier.quote}
                    </p>
                  </div>

                  <div className="flex items-center justify-between bg-slate-950 p-3 rounded-2xl border border-slate-800">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold">Mã voucher giảm giá</div>
                      <div className="text-base sm:text-lg font-black text-amber-300 tabular-nums">
                        {rewardTier.discountCode}
                      </div>
                    </div>

                    <button
                      onClick={() => handleApplyReward(rewardTier.discountCode, rewardTier.discountPercent)}
                      className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedCode === rewardTier.discountCode ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>ĐÃ ÁP DỤNG!</span>
                        </>
                      ) : (
                        <>
                          <span>DÙNG NGAY VÀO GIỎ</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="max-w-md mx-auto p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center space-y-2">
                  <div className="text-sm font-bold text-slate-200">
                    Chưa đạt mốc nhận quà (tối thiểu 300 điểm)
                  </div>
                  <p className="text-xs text-slate-400">
                    Đừng nản lòng! Chơi lại để tăng tốc độ và chuẩn xác hơn để nhận mã giảm giá 5%, 10% hoặc 15% nhé.
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={startGame}
                  className="px-6 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-sm transition-all shadow-lg shadow-sky-500/25 flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>CHƠI LẠI LẦN NỮA</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-sm transition-all border border-slate-700 cursor-pointer"
                >
                  Đóng
                </button>
              </div>

            </div>
          )}

        </div>

        {/* Footer info notice */}
        <div className="px-5 py-2.5 bg-slate-950/80 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1 text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
            Voucher có giá trị giảm trực tiếp trên tổng đơn hàng HBattery
          </span>
          <span className="tabular-nums text-slate-400 hidden sm:inline">
            HBattery • Energy Game
          </span>
        </div>

      </div>
    </div>
  );
};
