import React, {useEffect, useState} from 'react';
import {
  Bell,
  Bookmark,
  Check,
  Heart,
  Phone,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import {
  DAILY_REMINDERS,
  HELP_RESOURCES,
  INFO_TOPICS,
  MENTAL_HEALTH_TIPS,
  PROGRAM_STEPS,
} from '../data/beraniContent';

export type ModalView =
  | null
  | 'notifications'
  | 'first-step'
  | 'info'
  | 'cerita'
  | 'bantuan'
  | 'favorit'
  | 'tips'
  | 'program'
  | 'profil';

interface StoryEntry {
  id: string;
  mood: string;
  text: string;
  createdAt: string;
}

interface DetailModalProps {
  activeModal: ModalView;
  onClose: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  completedProgram: string[];
  onToggleProgram: (id: string) => void;
  stories: StoryEntry[];
  onAddStory: (mood: string, text: string) => void;
  userName: string;
  onChangeUserName: (name: string) => void;
  selectedTipId: string | null;
}

const MOODS = ['Tenang', 'Lelah', 'Cemas', 'Sedih', 'Berharap'];

export function DetailModal({
  activeModal,
  onClose,
  favorites,
  onToggleFavorite,
  completedProgram,
  onToggleProgram,
  stories,
  onAddStory,
  userName,
  onChangeUserName,
  selectedTipId,
}: DetailModalProps) {
  const [breathActive, setBreathActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Tarik napas' | 'Tahan' | 'Hembuskan'>('Tarik napas');
  const [breathCount, setBreathCount] = useState(4);
  const [selectedMood, setSelectedMood] = useState('Tenang');
  const [storyText, setStoryText] = useState('');
  const [nameInput, setNameInput] = useState(userName);

  useEffect(() => {
    setNameInput(userName);
  }, [userName]);

  useEffect(() => {
    if (!breathActive) return;
    const phases: Array<'Tarik napas' | 'Tahan' | 'Hembuskan'> = [
      'Tarik napas',
      'Tahan',
      'Hembuskan',
    ];
    let phaseIdx = 0;
    let sec = 4;
    setBreathPhase(phases[0]);
    setBreathCount(4);

    const interval = window.setInterval(() => {
      sec -= 1;
      if (sec <= 0) {
        phaseIdx = (phaseIdx + 1) % phases.length;
        sec = 4;
        setBreathPhase(phases[phaseIdx]);
      }
      setBreathCount(sec);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [breathActive]);

  useEffect(() => {
    if (!activeModal) {
      setBreathActive(false);
    }
  }, [activeModal]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (activeModal) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const titleMap: Record<Exclude<ModalView, null>, string> = {
    notifications: 'Pengingat Lembut',
    'first-step': 'Langkah Kecil Hari Ini',
    info: 'Info Mental Health',
    cerita: 'Ruang Cerita Aman',
    bantuan: 'Cari Bantuan Profesional',
    favorit: 'Daftar Favoritmu',
    tips: 'Untukmu · Tips Kesehatan Mental',
    program: 'Program Langkah Kecil',
    profil: 'Profil & Kenyamanan',
  };

  const favoriteTips = MENTAL_HEALTH_TIPS.filter((t) => favorites.includes(t.id));
  const favoriteTopics = INFO_TOPICS.filter((t) => favorites.includes(t.id));

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#1F3B6E]/30 backdrop-blur-xs p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={titleMap[activeModal]}
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-lg max-h-[86dvh] bg-[#FCF8EF] rounded-t-3xl md:rounded-3xl shadow-2xl border border-[#EDE5D3] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle on mobile */}
        <div className="md:hidden w-10 h-1.5 bg-[#D8D0BE] rounded-full mx-auto mt-3" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 pt-4 pb-3 border-b border-[#EFE8D8]">
          <h2 className="font-display text-xl font-bold text-[#1F3B6E]">
            {titleMap[activeModal]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#1F3B6E] hover:bg-[#E8EFFB] transition-colors focus-visible:outline-2 focus-visible:outline-[#2E579D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          {activeModal === 'notifications' && (
            <div className="space-y-3">
              {DAILY_REMINDERS.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-4 shadow-berani space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#1F3B6E] text-sm flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#2E579D]" />
                      {item.title}
                    </span>
                    <span className="text-xs text-[#5E749B]">{item.time}</span>
                  </div>
                  <p className="text-sm text-[#39517A] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          )}

          {activeModal === 'first-step' && (
            <div className="space-y-5">
              <div className="bg-[#E8EFFB] rounded-2xl p-5 text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-white flex items-center justify-center shadow-berani">
                  <Wind className="w-7 h-7 text-[#2E579D]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#1F3B6E]">
                  Latihan Napas 4-4-4
                </h3>
                {breathActive ? (
                  <div className="py-2 space-y-1">
                    <p className="text-base font-semibold text-[#2E579D]">{breathPhase}</p>
                    <p className="font-display text-4xl font-bold text-[#1F3B6E] tabular-nums">
                      {breathCount}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-[#39517A]">
                    Ambil jeda sebentar. Ikuti irama napas pelan untuk menenangkan tubuh dan pikiran.
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setBreathActive((v) => !v)}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#2E579D] hover:bg-[#244682] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  {breathActive ? 'Selesai Bernapas' : 'Mulai Bernapas'}
                </button>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-berani space-y-3">
                <p className="text-sm font-semibold text-[#1F3B6E]">
                  Bagaimana perasaanmu saat ini?
                </p>
                <div className="flex flex-wrap gap-2">
                  {MOODS.map((mood) => (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => setSelectedMood(mood)}
                      className={`min-h-[40px] px-4 py-1.5 rounded-xl text-sm font-medium transition-colors ${
                        selectedMood === mood
                          ? 'bg-[#2E579D] text-white'
                          : 'bg-[#FDF2D4] text-[#1F3B6E] hover:bg-[#FBE6B2]'
                      }`}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-[#39517A] leading-relaxed">
                  {selectedMood === 'Tenang' &&
                    'Senang mendengar hatimu terasa cukup tenang hari ini. Nikmati momen ini ya.'}
                  {selectedMood === 'Lelah' &&
                    'Wajar sekali merasa lelah. Izinkan dirimu beristirahat tanpa rasa bersalah.'}
                  {selectedMood === 'Cemas' &&
                    'Kamu aman di sini. Fokus pada satu hal kecil yang bisa kamu kendalikan hari ini.'}
                  {selectedMood === 'Sedih' &&
                    'Tidak apa-apa jika hari ini terasa berat. Kamu tidak harus melewati semuanya sendirian.'}
                  {selectedMood === 'Berharap' &&
                    'Harapan sekecil apa pun adalah langkah baik menuju hari yang lebih ringan.'}
                </p>
              </div>
            </div>
          )}

          {activeModal === 'info' && (
            <div className="space-y-3">
              {INFO_TOPICS.map((topic) => {
                const isFav = favorites.includes(topic.id);
                return (
                  <div
                    key={topic.id}
                    className="bg-white rounded-2xl p-4 shadow-berani space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-[#1F3B6E] text-base">{topic.title}</h3>
                        <p className="text-xs text-[#5E749B] mt-0.5">{topic.summary}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(topic.id)}
                        aria-label={isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'}
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl hover:bg-[#E8EFFB] transition-colors shrink-0"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            isFav ? 'fill-[#F5BA38] text-[#F5BA38]' : 'text-[#2E579D]'
                          }`}
                        />
                      </button>
                    </div>
                    <p className="text-sm text-[#39517A] leading-relaxed">{topic.detail}</p>
                  </div>
                );
              })}
            </div>
          )}

          {activeModal === 'cerita' && (
            <div className="space-y-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!storyText.trim()) return;
                  onAddStory(selectedMood, storyText.trim());
                  setStoryText('');
                }}
                className="bg-white rounded-2xl p-4 shadow-berani space-y-3"
              >
                <label htmlFor="cerita-input" className="block text-sm font-semibold text-[#1F3B6E]">
                  Ceritakan apa yang kamu rasakan hari ini
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {MOODS.map((mood) => (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => setSelectedMood(mood)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        selectedMood === mood
                          ? 'bg-[#2E579D] text-white'
                          : 'bg-[#FDF2D4] text-[#1F3B6E]'
                      }`}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
                <textarea
                  id="cerita-input"
                  rows={3}
                  value={storyText}
                  onChange={(e) => setStoryText(e.target.value)}
                  placeholder="Tulis dengan bebas di sini... Catatan ini hanya tersimpan aman di perangkatmu."
                  className="w-full rounded-xl bg-[#FCF8EF] border border-[#E5DEC9] p-3 text-sm text-[#1F3B6E] placeholder:text-[#7E8FA9] focus:outline-2 focus:outline-[#2E579D]"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2 rounded-full bg-[#2E579D] hover:bg-[#244682] text-white text-sm font-semibold transition-colors"
                  >
                    Simpan Cerita
                  </button>
                </div>
              </form>

              <div className="space-y-2.5">
                <h3 className="text-sm font-semibold text-[#1F3B6E]">Catatan Tersimpan</h3>
                {stories.length === 0 ? (
                  <p className="text-sm text-[#5E749B] bg-[#FDF2D4]/70 rounded-2xl p-4">
                    Belum ada cerita tersimpan. Mulailah menulis satu kalimat jujur untuk dirimu sendiri.
                  </p>
                ) : (
                  stories.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl p-4 shadow-berani space-y-1">
                      <div className="flex items-center gap-2 text-xs text-[#5E749B]">
                        <span className="font-semibold text-[#2E579D]">{item.mood}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.createdAt}</span>
                      </div>
                      <p className="text-sm text-[#39517A] leading-relaxed">{item.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeModal === 'bantuan' && (
            <div className="space-y-3">
              <div className="bg-[#FDF2D4] rounded-2xl p-4 text-sm text-[#1F3B6E] leading-relaxed">
                Jika kamu merasa sedang berada di titik yang sangat berat atau membutuhkan pendampingan langsung, jangan ragu menghubungi layanan resmi berikut.
              </div>
              {HELP_RESOURCES.map((res) => (
                <div
                  key={res.id}
                  className="bg-white rounded-2xl p-4 shadow-berani flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <h3 className="font-semibold text-[#1F3B6E] text-sm">{res.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-[#5E749B]">
                      <span className="font-semibold text-[#2E579D]">{res.contact}</span>
                      <span aria-hidden="true">·</span>
                      <span>{res.hours}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#39517A] leading-relaxed">
                      {res.description}
                    </p>
                  </div>
                  {res.href && (
                    <a
                      href={res.href}
                      aria-label={`Hubungi ${res.name}`}
                      className="min-h-[44px] min-w-[44px] rounded-full bg-[#2E579D] hover:bg-[#244682] text-white flex items-center justify-center shrink-0 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeModal === 'favorit' && (
            <div className="space-y-3">
              {favoriteTips.length === 0 && favoriteTopics.length === 0 ? (
                <div className="bg-white rounded-2xl p-6 text-center shadow-berani space-y-2">
                  <Sparkles className="w-8 h-8 text-[#F5BA38] mx-auto" />
                  <p className="font-semibold text-[#1F3B6E]">Belum ada favorit tersimpan</p>
                  <p className="text-sm text-[#5E749B]">
                    Simpan tips atau artikel dari menu Info Mental Health dan Untukmu agar mudah dibaca lagi nanti.
                  </p>
                </div>
              ) : (
                <>
                  {favoriteTips.map((tip) => (
                    <div key={tip.id} className="bg-white rounded-2xl p-4 shadow-berani space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-semibold text-[#1F3B6E]">{tip.title}</h3>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(tip.id)}
                          aria-label="Hapus dari favorit"
                          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl hover:bg-[#E8EFFB]"
                        >
                          <Bookmark className="w-5 h-5 fill-[#F5BA38] text-[#F5BA38]" />
                        </button>
                      </div>
                      <p className="text-sm text-[#39517A]">{tip.summary}</p>
                    </div>
                  ))}
                  {favoriteTopics.map((topic) => (
                    <div key={topic.id} className="bg-white rounded-2xl p-4 shadow-berani space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-semibold text-[#1F3B6E]">{topic.title}</h3>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(topic.id)}
                          aria-label="Hapus dari favorit"
                          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl hover:bg-[#E8EFFB]"
                        >
                          <Heart className="w-5 h-5 fill-[#F5BA38] text-[#F5BA38]" />
                        </button>
                      </div>
                      <p className="text-sm text-[#39517A]">{topic.detail}</p>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}

          {activeModal === 'tips' && (
            <div className="space-y-3">
              {MENTAL_HEALTH_TIPS.map((tip) => {
                const isFav = favorites.includes(tip.id);
                const isHighlighted = selectedTipId === tip.id;
                return (
                  <div
                    key={tip.id}
                    className={`bg-white rounded-2xl p-4 shadow-berani space-y-2.5 ${
                      isHighlighted ? 'ring-2 ring-[#FCD35C]' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#5E749B]">
                          <span>{tip.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{tip.readTime}</span>
                        </div>
                        <h3 className="font-semibold text-[#1F3B6E] text-base mt-0.5">
                          {tip.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(tip.id)}
                        aria-label={isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'}
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl hover:bg-[#E8EFFB] shrink-0"
                      >
                        <Bookmark
                          className={`w-5 h-5 ${
                            isFav ? 'fill-[#F5BA38] text-[#F5BA38]' : 'text-[#2E579D]'
                          }`}
                        />
                      </button>
                    </div>
                    <p className="text-sm text-[#39517A] leading-relaxed">{tip.summary}</p>
                    <ul className="space-y-1.5 pt-1">
                      {tip.steps.map((step, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-[#39517A] flex items-start gap-2"
                        >
                          <span className="font-semibold text-[#2E579D] tabular-nums">
                            {idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}

          {activeModal === 'program' && (
            <div className="space-y-3">
              <p className="text-sm text-[#39517A]">
                Pilih langkah kecil sesuai kemampuanmu hari ini. Tidak ada target yang harus dikejar terburu-buru.
              </p>
              {PROGRAM_STEPS.map((step) => {
                const done = completedProgram.includes(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => onToggleProgram(step.id)}
                    className="w-full text-left bg-white rounded-2xl p-4 shadow-berani flex items-start gap-3.5 hover:bg-[#FAFBFD] transition-colors"
                  >
                    <span
                      className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        done
                          ? 'bg-[#2E579D] text-white'
                          : 'border-2 border-[#B7C7E3] text-transparent'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </span>
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold text-[#2E579D]">{step.day}</span>
                      <h3 className="font-semibold text-[#1F3B6E] text-sm">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-[#39517A] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {activeModal === 'profil' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-4 shadow-berani space-y-3">
                <label htmlFor="profile-name" className="block text-sm font-semibold text-[#1F3B6E]">
                  Nama Panggilan
                </label>
                <div className="flex gap-2">
                  <input
                    id="profile-name"
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Sahabat BERANI"
                    className="flex-1 min-h-[44px] rounded-xl bg-[#FCF8EF] border border-[#E5DEC9] px-3.5 text-sm text-[#1F3B6E] focus:outline-2 focus:outline-[#2E579D]"
                  />
                  <button
                    type="button"
                    onClick={() => onChangeUserName(nameInput.trim() || 'Sahabat BERANI')}
                    className="min-h-[44px] px-5 rounded-xl bg-[#2E579D] hover:bg-[#244682] text-white text-sm font-semibold transition-colors"
                  >
                    Simpan
                  </button>
                </div>
              </div>

              <div className="bg-[#E8EFFB] rounded-2xl p-4 space-y-1.5">
                <p className="text-sm font-semibold text-[#1F3B6E]">Privasi Terjaga</p>
                <p className="text-xs sm:text-sm text-[#39517A] leading-relaxed">
                  Semua catatan cerita, daftar favorit, dan progres langkah kecilmu disimpan langsung di peramban perangkatmu sendiri.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
