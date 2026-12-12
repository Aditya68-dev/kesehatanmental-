import React, {useEffect, useState} from 'react';
import {ArrowRight, Bell, Heart, Home, LayoutGrid, User} from 'lucide-react';
import {
  BeraniWordmark,
  BookIcon,
  ChatBubbleIcon,
  HeroHuggingHeartIllustration,
  LifebuoyIcon,
  SplitHeartLogo,
  SproutThumbnail,
  StarCardIcon,
} from './components/BeraniGraphics';
import {DetailModal, ModalView} from './components/DetailModal';

interface StoryEntry {
  id: string;
  mood: string;
  text: string;
  createdAt: string;
}

type NavTab = 'beranda' | 'program' | 'favorit' | 'profil';

const STORAGE_KEYS = {
  favorites: 'berani_favorites_v1',
  program: 'berani_program_v1',
  stories: 'berani_stories_v1',
  name: 'berani_user_name_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeNav, setActiveNav] = useState<NavTab>('beranda');
  const [activeModal, setActiveModal] = useState<ModalView>(null);
  const [selectedTipId, setSelectedTipId] = useState<string | null>(null);

  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, ['tips-kesehatan-mental']),
  );
  const [completedProgram, setCompletedProgram] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.program, []),
  );
  const [stories, setStories] = useState<StoryEntry[]>(() =>
    readStorage<StoryEntry[]>(STORAGE_KEYS.stories, []),
  );
  const [userName, setUserName] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.name, 'Sahabat BERANI'),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.program, JSON.stringify(completedProgram));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedProgram]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.stories, JSON.stringify(stories));
    } catch {
      // Ignore storage quota errors
    }
  }, [stories]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.name, JSON.stringify(userName));
    } catch {
      // Ignore storage quota errors
    }
  }, [userName]);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleProgram = (id: string) => {
    setCompletedProgram((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddStory = (mood: string, text: string) => {
    const newEntry: StoryEntry = {
      id: `story-${Date.now()}`,
      mood,
      text,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
      }),
    };
    setStories((prev) => [newEntry, ...prev]);
  };

  const handleNavSelect = (tab: NavTab) => {
    setActiveNav(tab);
    if (tab === 'beranda') {
      setActiveModal(null);
    } else {
      setActiveModal(tab);
    }
  };

  const handleCloseModal = () => {
    setActiveModal(null);
    setActiveNav('beranda');
    setSelectedTipId(null);
  };

  const openTips = (tipId: string | null = null) => {
    setSelectedTipId(tipId);
    setActiveModal('tips');
  };

  return (
    <div className="min-h-dvh md:h-dvh bg-[#FCF8EF] text-[#1F3B6E] flex flex-col md:overflow-hidden">
      {/* Mobile Header (matches reference image 100%) */}
      <header className="md:hidden w-full max-w-md mx-auto px-5 pt-3 pb-1 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={() => handleNavSelect('beranda')}
          aria-label="BERANI Beranda"
          className="min-h-[44px] min-w-[44px] flex items-center justify-start focus-visible:outline-2 focus-visible:outline-[#2E579D] rounded-xl"
        >
          <SplitHeartLogo className="w-9 h-9" />
        </button>

        <BeraniWordmark />

        <button
          type="button"
          onClick={() => setActiveModal('notifications')}
          aria-label="Notifikasi"
          className="min-h-[44px] min-w-[44px] flex items-center justify-end text-[#203B6E] hover:text-[#2E579D] transition-colors focus-visible:outline-2 focus-visible:outline-[#2E579D] rounded-xl"
        >
          <Bell className="w-[26px] h-[26px]" strokeWidth={2} />
        </button>
      </header>

      {/* Desktop Header (clean 3-zone minimalist top bar) */}
      <header className="hidden md:flex w-full max-w-6xl mx-auto px-8 lg:px-10 pt-5 pb-2 items-center justify-between gap-8 shrink-0">
        <button
          type="button"
          onClick={() => handleNavSelect('beranda')}
          className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-[#2E579D] rounded-2xl pr-2"
        >
          <SplitHeartLogo className="w-10 h-10 shrink-0" />
          <BeraniWordmark compact />
        </button>

        <nav aria-label="Navigasi utama" className="flex items-center gap-7">
          {(
            [
              {id: 'beranda', label: 'Beranda', Icon: Home},
              {id: 'program', label: 'Program', Icon: LayoutGrid},
              {id: 'favorit', label: 'Favorit', Icon: Heart},
              {id: 'profil', label: 'Profil', Icon: User},
            ] as const
          ).map(({id, label, Icon}) => {
            const isActive = activeNav === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNavSelect(id)}
                className={`relative min-h-[44px] px-2 flex items-center gap-2 text-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#2E579D] rounded-lg ${
                  isActive
                    ? 'font-bold text-[#2E579D]'
                    : 'font-medium text-[#39517A] hover:text-[#1F3B6E]'
                }`}
              >
                <Icon
                  className="w-[18px] h-[18px]"
                  strokeWidth={isActive ? 2.4 : 1.9}
                  fill={id === 'beranda' && isActive ? '#2E579D' : 'none'}
                />
                <span>{label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 left-2 right-2 h-[3px] rounded-full bg-[#F7C547]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setActiveModal('notifications')}
          aria-label="Notifikasi"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white shadow-berani text-[#203B6E] hover:bg-[#E8EFFB] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#2E579D]"
        >
          <Bell className="w-5 h-5" strokeWidth={2} />
        </button>
      </header>

      {/* Main Single-Screen Content */}
      <main className="flex-1 w-full max-w-md md:max-w-6xl mx-auto px-4 md:px-8 lg:px-10 pt-1 md:py-4 pb-[82px] md:pb-6 flex flex-col md:grid md:grid-cols-12 md:gap-8 lg:gap-12 md:items-center md:overflow-y-auto">
        {/* Left Column on Desktop / Top Hero on Mobile */}
        <section className="md:col-span-6 lg:col-span-5 flex flex-col justify-center">
          <div className="-mx-4 md:mx-0 flex justify-center">
            <HeroHuggingHeartIllustration className="w-full max-w-[430px] md:max-w-[460px] h-auto select-none" />
          </div>

          {/* Primary Banner Card ("Kamu tidak sendiri ♡") */}
          <button
            type="button"
            onClick={() => setActiveModal('first-step')}
            className="-mt-6 md:-mt-8 relative z-10 w-full text-left bg-white rounded-[20px] md:rounded-3xl shadow-berani hover:shadow-berani-hover px-5 py-4 md:px-6 md:py-5 flex items-center justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#2E579D]"
          >
            <div className="min-w-0">
              <h1 className="font-display text-[19px] sm:text-[21px] md:text-[23px] font-bold text-[#1F3B6E] leading-tight flex items-center gap-1.5">
                <span>Kamu tidak sendiri</span>
                <svg
                  viewBox="0 0 20 18"
                  className="w-[18px] h-[18px] shrink-0"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M10 16C10 16 2 10.8 2 5.7C2 3.2 4 1.4 6.4 1.4C8 1.4 9.3 2.3 10 3.6C10.7 2.3 12 1.4 13.6 1.4C16 1.4 18 3.2 18 5.7C18 10.8 10 16 10 16Z"
                    stroke="#1F3B6E"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </h1>
              <p className="text-[13.5px] md:text-[14.5px] text-[#2D4774] leading-snug mt-1 max-w-[26ch] md:max-w-[30ch]">
                Mari mulai langkah kecil untuk kesehatan mentalmu!
              </p>
            </div>

            <span
              aria-hidden="true"
              className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#335DA3] text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <ArrowRight className="w-5 h-5" strokeWidth={2.3} />
            </span>
          </button>
        </section>

        {/* Right Column on Desktop / Middle & Lower Content on Mobile */}
        <section className="md:col-span-6 lg:col-span-7 flex flex-col justify-center mt-4 md:mt-0 gap-5 md:gap-6">
          {/* 2x2 Feature Cards Grid */}
          <div className="grid grid-cols-2 gap-3.5 md:gap-4 lg:gap-5">
            {/* Info Mental Health */}
            <button
              type="button"
              onClick={() => setActiveModal('info')}
              className="bg-[#E8EFFB] hover:bg-[#DFE9FA] rounded-[20px] md:rounded-3xl py-4 px-3 md:py-6 md:px-5 flex flex-col items-center justify-center gap-2 md:gap-3 text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] min-h-[112px] md:min-h-[146px] focus-visible:outline-2 focus-visible:outline-[#2E579D]"
            >
              <BookIcon className="w-12 h-11 md:w-14 md:h-12" />
              <span className="font-semibold text-[15px] md:text-[16px] leading-tight text-[#1F3B6E]">
                Info
                <br />
                Mental Health
              </span>
            </button>

            {/* Cerita */}
            <button
              type="button"
              onClick={() => setActiveModal('cerita')}
              className="bg-[#FDF2D4] hover:bg-[#FCEAC0] rounded-[20px] md:rounded-3xl py-4 px-3 md:py-6 md:px-5 flex flex-col items-center justify-center gap-2 md:gap-3 text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] min-h-[112px] md:min-h-[146px] focus-visible:outline-2 focus-visible:outline-[#2E579D]"
            >
              <ChatBubbleIcon className="w-12 h-11 md:w-14 md:h-12" />
              <span className="font-semibold text-[15px] md:text-[16px] leading-tight text-[#1F3B6E]">
                Cerita
              </span>
            </button>

            {/* Cari Bantuan */}
            <button
              type="button"
              onClick={() => setActiveModal('bantuan')}
              className="bg-[#FDF2D4] hover:bg-[#FCEAC0] rounded-[20px] md:rounded-3xl py-4 px-3 md:py-6 md:px-5 flex flex-col items-center justify-center gap-2 md:gap-3 text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] min-h-[112px] md:min-h-[146px] focus-visible:outline-2 focus-visible:outline-[#2E579D]"
            >
              <LifebuoyIcon className="w-12 h-12 md:w-14 md:h-14" />
              <span className="font-semibold text-[15px] md:text-[16px] leading-tight text-[#1F3B6E]">
                Cari
                <br />
                Bantuan
              </span>
            </button>

            {/* Favorit */}
            <button
              type="button"
              onClick={() => handleNavSelect('favorit')}
              className="bg-[#E8EFFB] hover:bg-[#DFE9FA] rounded-[20px] md:rounded-3xl py-4 px-3 md:py-6 md:px-5 flex flex-col items-center justify-center gap-2 md:gap-3 text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] min-h-[112px] md:min-h-[146px] focus-visible:outline-2 focus-visible:outline-[#2E579D]"
            >
              <StarCardIcon className="w-12 h-12 md:w-14 md:h-14" />
              <span className="font-semibold text-[15px] md:text-[16px] leading-tight text-[#1F3B6E]">
                Favorit
              </span>
            </button>
          </div>

          {/* "Untukmu" Section */}
          <div>
            <div className="flex items-center justify-between px-0.5">
              <h2 className="font-display text-[19px] md:text-[21px] font-bold text-[#1F3B6E]">
                Untukmu
              </h2>
              <button
                type="button"
                onClick={() => openTips(null)}
                className="min-h-[40px] px-2 -mr-2 inline-flex items-center gap-1.5 text-[13.5px] md:text-sm font-medium text-[#1F3B6E] hover:text-[#2E579D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2E579D] rounded-lg"
              >
                <span>Lihat Semua</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => openTips('tips-kesehatan-mental')}
              className="mt-1.5 w-full text-left bg-white rounded-[20px] md:rounded-3xl shadow-berani hover:shadow-berani-hover p-3 pr-4 md:p-3.5 md:pr-5 flex items-center justify-between gap-3.5 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#2E579D]"
            >
              <div className="flex items-center gap-3.5 md:gap-4 min-w-0">
                <SproutThumbnail className="w-[92px] h-[62px] md:w-[108px] md:h-[72px] shrink-0 rounded-xl" />
                <span className="font-semibold text-[14.5px] md:text-[16px] leading-snug text-[#1F3B6E]">
                  Tips Menjaga
                  <br className="md:hidden" /> Kesehatan Mental
                </span>
              </div>

              <span
                aria-hidden="true"
                className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-[#335DA3] text-white flex items-center justify-center shrink-0"
              >
                <ArrowRight className="w-5 h-5" strokeWidth={2.3} />
              </span>
            </button>
          </div>
        </section>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (matches reference image 100%) */}
      <nav
        aria-label="Navigasi bawah"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EFECE4] shadow-nav-top"
      >
        <div className="max-w-md mx-auto grid grid-cols-4 h-[64px]">
          {(
            [
              {id: 'beranda', label: 'Beranda', Icon: Home},
              {id: 'program', label: 'Program', Icon: LayoutGrid},
              {id: 'favorit', label: 'Favorit', Icon: Heart},
              {id: 'profil', label: 'Profil', Icon: User},
            ] as const
          ).map(({id, label, Icon}) => {
            const isActive = activeNav === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNavSelect(id)}
                className="relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] focus-visible:outline-2 focus-visible:outline-[#2E579D]"
              >
                <Icon
                  className={`w-[22px] h-[22px] transition-colors ${
                    isActive ? 'text-[#2E579D]' : 'text-[#3B537C]'
                  }`}
                  strokeWidth={isActive ? 2.2 : 1.75}
                  fill={id === 'beranda' && isActive ? '#2E579D' : 'none'}
                />
                <span
                  className={`text-[11px] leading-tight tracking-tight ${
                    isActive
                      ? 'font-bold text-[#2E579D]'
                      : 'font-medium text-[#3B537C]'
                  }`}
                >
                  {label}
                </span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="w-11 h-[3px] rounded-full bg-[#F7C547] mt-0.5"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Interactive Modals / Drawers */}
      <DetailModal
        activeModal={activeModal}
        onClose={handleCloseModal}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
        completedProgram={completedProgram}
        onToggleProgram={handleToggleProgram}
        stories={stories}
        onAddStory={handleAddStory}
        userName={userName}
        onChangeUserName={setUserName}
        selectedTipId={selectedTipId}
      />
    </div>
  );
}
