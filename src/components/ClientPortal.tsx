import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Lock,
  Download,
  ChevronLeft,
  ChevronRight,
  Search,
  Share2,
  Check,
  ExternalLink,
  MessageSquare,
  Play,
  FileText,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

// Replace with your WhatsApp number in international format (no + or spaces), e.g. '2348012345678'
const STUDIO_WHATSAPP_NUMBER = '2348082186448';

interface VideoStream {
  title: string;
  url: string;
}

interface Project {
  id: string;
  client_name: string;
  project_title: string;
  slug: string;
  pin: string;
  passcode?: string;
  video_url?: string;
  videos?: VideoStream[];
  download_url?: string;
  director_notes?: string;
}

const getDriveEmbedUrl = (url: string): string | null => {
  if (!url || !url.includes('drive.google.com')) return null;
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return null;
};

const getYouTubeEmbedUrl = (url: string): string | null => {
  if (!url || (!url.includes('youtube.com') && !url.includes('youtu.be'))) return null;
  if (url.includes('/embed/')) return url;
  const match =
    url.match(/[?&]v=([a-zA-Z0-9_-]{11})/) ||
    url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/) ||
    url.match(/youtube\.com\/live\/([a-zA-Z0-9_-]{11})/);
  if (match && match[1]) {
    return `https://www.youtube.com/embed/${match[1]}`;
  }
  return null;
};

const padIndex = (n: number) => String(n).padStart(2, '0');

export const ClientPortal: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [project, setProject] = useState<Project | null>(null);
  const [inputPin, setInputPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(true);

  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const [isFullscreenOverlay, setIsFullscreenOverlay] = useState(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const playerContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchProject();
  }, [slug]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsNativeFullscreen(Boolean(document.fullscreenElement));
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreenOverlay) {
        setIsFullscreenOverlay(false);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreenOverlay]);

  useEffect(() => {
    document.body.style.overflow = isFullscreenOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreenOverlay]);

  const handleToggleFullscreen = async () => {
    if (isFullscreenOverlay) {
      setIsFullscreenOverlay(false);
      return;
    }

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    try {
      if (playerContainerRef.current?.requestFullscreen) {
        await playerContainerRef.current.requestFullscreen();
      } else {
        setIsFullscreenOverlay(true);
      }
    } catch {
      setIsFullscreenOverlay(true);
    }
  };

  const fetchProject = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('client_projects')
        .select('*')
        .eq('slug', slug)
        .single();

      if (error) throw error;
      setProject(data);

      // Restore unlock state for this session
      if (slug && sessionStorage.getItem(`ts_unlocked_${slug}`) === 'true') {
        setIsAuthenticated(true);
      }

      // Support deep-linking via ?v=4 (1-based index)
      const vParam = parseInt(searchParams.get('v') || '', 10);
      const listLen = Array.isArray(data?.videos) ? data.videos.length : 1;
      if (!isNaN(vParam) && vParam >= 1 && vParam <= listLen) {
        setSelectedVideoIndex(vParam - 1);
      }
    } catch (err: any) {
      console.error('Error fetching project:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const validPin = project?.pin || project?.passcode;
    if (project && inputPin.trim() === validPin) {
      setIsAuthenticated(true);
      setErrorMsg('');
      if (slug) sessionStorage.setItem(`ts_unlocked_${slug}`, 'true');
    } else {
      setErrorMsg('Invalid Access PIN. Please check and try again.');
    }
  };

  const videoList: VideoStream[] = useMemo(() => {
    if (!project) return [];
    return Array.isArray(project.videos) && project.videos.length > 0
      ? project.videos
      : [{ title: 'Main Deliverable', url: project.video_url || '' }];
  }, [project]);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return videoList
      .map((vid, originalIndex) => ({ ...vid, originalIndex }))
      .filter((vid) => !q || (vid.title || '').toLowerCase().includes(q));
  }, [videoList, searchQuery]);

  const handleSelectVideo = (index: number) => {
    setSelectedVideoIndex(index);
    setSearchParams({ v: String(index + 1) }, { replace: true });
  };

  const handleCopyClipLink = (index: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const shareUrl = `${window.location.origin}/client/${slug}?v=${index + 1}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] bg-black flex flex-col items-center justify-center text-zinc-500 pt-20 gap-3">
        <div className="w-6 h-6 border-2 border-zinc-700 border-t-sky-500 rounded-full animate-spin" />
        <span className="text-xs font-mono tracking-widest uppercase">Loading Screening Room...</span>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-[80vh] bg-black flex flex-col items-center justify-center text-center px-6 pt-20">
        <p className="text-red-400 font-bold text-lg mb-2">Deliverable Portal Not Found</p>
        <p className="text-zinc-500 text-sm max-w-md">
          This link may have expired or been moved. Please reach out to Tonyshotit Studios for an updated link.
        </p>
      </div>
    );
  }

  // PIN LOCK SCREEN (With subtle darkened on-set background photo)
  if (!isAuthenticated) {
    return (
      <div className="relative min-h-[88vh] flex items-center justify-center p-4 pt-24 overflow-hidden bg-black">
        <img
          src="/tony-on-set.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        />
        <div className="absolute inset-0 bg-black/80 pointer-events-none" />

        <div className="relative z-10 bg-[#0A0A0A] border border-zinc-800 rounded-xl p-7 sm:p-9 max-w-md w-full text-center shadow-2xl">
          <div className="flex justify-center mb-5">
            <div className="bg-black border border-zinc-800 rounded-lg px-3.5 py-2 inline-flex items-center gap-2.5">
              <img src="/tony_white.png" alt="Tonyshotit Studios" className="h-6 w-auto object-contain" />
              <span className="h-4 w-px bg-zinc-800" />
              <Lock className="w-3.5 h-3.5 text-sky-400" />
            </div>
          </div>

          <p className="text-[10px] font-mono font-bold text-sky-400 tracking-[0.2em] uppercase mb-1.5">
            {project.client_name}
          </p>
          <h2 className="text-white text-xl sm:text-2xl font-black mb-2 tracking-tight uppercase">
            {project.project_title}
          </h2>
          <p className="text-zinc-400 text-xs mb-6">
            Enter your private access PIN to view &amp; download deliverables
          </p>

          <form onSubmit={handleUnlock}>
            <div className="relative mb-4">
              <input
                type={showPin ? 'text' : 'password'}
                inputMode="numeric"
                value={inputPin}
                onChange={(e) => setInputPin(e.target.value)}
                placeholder="• • • •"
                className="w-full p-3.5 pr-12 bg-black border border-zinc-700 rounded-lg text-white text-center tracking-[0.45em] text-2xl font-mono focus:outline-none focus:border-sky-500 placeholder-zinc-700"
              />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1.5 transition-colors cursor-pointer"
                title={showPin ? 'Hide PIN' : 'Show PIN'}
              >
                {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {errorMsg && <p className="text-red-400 text-xs mb-4 font-medium">{errorMsg}</p>}

            <button
              type="submit"
              className="w-full py-3.5 bg-white text-black font-black rounded-lg hover:bg-sky-400 transition-colors uppercase text-xs tracking-widest cursor-pointer"
            >
              Unlock Screening Room
            </button>
          </form>
        </div>
      </div>
    );
  }

  const currentVideo = videoList[selectedVideoIndex] || videoList[0];
  const driveEmbedUrl = currentVideo?.url ? getDriveEmbedUrl(currentVideo.url) : null;
  const ytEmbedUrl = !driveEmbedUrl && currentVideo?.url ? getYouTubeEmbedUrl(currentVideo.url) : null;
  const activeEmbedUrl = driveEmbedUrl || ytEmbedUrl;

  const isExpanded = isFullscreenOverlay || isNativeFullscreen;
  const hasPrev = selectedVideoIndex > 0;
  const hasNext = selectedVideoIndex < videoList.length - 1;

  const waFeedbackText = encodeURIComponent(
    `Hi Anthony, feedback on "${project.project_title}" — Clip ${padIndex(selectedVideoIndex + 1)} (${currentVideo?.title || 'Main Video'}): `
  );
  const waHref = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${waFeedbackText}`;

  return (
    <div className="min-h-screen bg-black text-white pt-20 sm:pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TOP PROJECT HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-5 border-b border-zinc-900">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono font-bold text-sky-400 tracking-[0.2em] uppercase">
                {project.client_name}
              </span>
              <span className="text-zinc-700">•</span>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                {videoList.length} {videoList.length === 1 ? 'Deliverable' : 'Deliverables'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight text-white break-words leading-tight">
              {project.project_title}
            </h1>
          </div>

          {project.download_url && (
            <a
              href={project.download_url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-sky-400 text-black px-5 py-3 rounded-lg font-black text-xs tracking-wider uppercase transition-colors shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download Deliverables</span>
            </a>
          )}
        </div>

        {/* MAIN SCREENING LAYOUT: STICKY PLAYER ON MOBILE, 70/30 SPLIT ON DESKTOP */}
        <div className={`grid grid-cols-1 ${videoList.length > 1 ? 'lg:grid-cols-12' : ''} gap-6 items-start`}>
          {/* LEFT / TOP: VIDEO PLAYER + CONTROLS */}
          <div className={videoList.length > 1 ? 'lg:col-span-8' : 'w-full'}>
            {/* Sticky wrapper on mobile so player stays pinned while scrolling playlist */}
            <div className="sticky top-[68px] lg:static z-30 bg-black pb-3 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
              <div
                ref={playerContainerRef}
                className={
                  isFullscreenOverlay
                    ? 'fixed inset-0 z-[9999] bg-black flex items-center justify-center p-2'
                    : 'relative w-full aspect-video bg-[#0A0A0A] rounded-lg overflow-hidden border border-zinc-800 shadow-2xl'
                }
              >
                <div className={isFullscreenOverlay ? 'relative w-full h-full flex items-center justify-center' : 'w-full h-full'}>
                  {activeEmbedUrl ? (
                    <iframe
                      key={activeEmbedUrl}
                      src={activeEmbedUrl}
                      title={currentVideo?.title || 'Client Video Preview'}
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      className={isFullscreenOverlay ? 'w-full h-[85vh] border-0' : 'w-full h-full border-0'}
                    />
                  ) : currentVideo?.url ? (
                    <video
                      key={currentVideo.url}
                      controls
                      playsInline
                      className="w-full h-full object-contain bg-black block"
                    >
                      <source src={currentVideo.url} type="video/mp4" />
                      Your browser does not support playing this video directly.
                    </video>
                  ) : (
                    <div className="flex items-center justify-center h-full text-zinc-500 text-sm p-8">
                      No valid video stream URL available for this selection.
                    </div>
                  )}

                  {/* Bottom-Left Fullscreen / Expand Button */}
                  <button
                    type="button"
                    onClick={handleToggleFullscreen}
                    title={isExpanded ? 'Exit Fullscreen' : 'Fullscreen'}
                    className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-black/80 hover:bg-sky-500 text-white hover:text-black border border-zinc-700 text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm transition-colors cursor-pointer"
                  >
                    {isExpanded ? (
                      <>
                        <Minimize2 className="w-3.5 h-3.5" />
                        <span>Exit</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Fullscreen</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* ONE-THUMB CONTROL BAR DIRECTLY UNDER PLAYER */}
              <div className="mt-3 bg-[#0A0A0A] border border-zinc-800 rounded-lg p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-sky-400 uppercase tracking-widest mb-0.5">
                      <span>NOW PLAYING</span>
                      <span className="text-zinc-600">•</span>
                      <span>
                        {padIndex(selectedVideoIndex + 1)} / {padIndex(videoList.length)}
                      </span>
                    </div>
                    <h2 className="text-sm sm:text-base font-bold text-white truncate">
                      {currentVideo?.title || `Deliverable ${selectedVideoIndex + 1}`}
                    </h2>
                  </div>

                  {/* PREV / NEXT NAVIGATION */}
                  {videoList.length > 1 && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={!hasPrev}
                        onClick={() => hasPrev && handleSelectVideo(selectedVideoIndex - 1)}
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded bg-zinc-900 border border-zinc-800 text-xs font-bold text-white hover:bg-zinc-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        disabled={!hasNext}
                        onClick={() => hasNext && handleSelectVideo(selectedVideoIndex + 1)}
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded bg-zinc-900 border border-zinc-800 text-xs font-bold text-white hover:bg-zinc-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* QUICK ACTIONS: SHARE CLIP, OPEN EXTERNALLY, WHATSAPP FEEDBACK */}
                <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-zinc-900">
                  <button
                    type="button"
                    onClick={() => handleCopyClipLink(selectedVideoIndex)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[11px] font-semibold text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedIndex === selectedVideoIndex ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5 text-sky-400" />
                        <span>Share Clip</span>
                      </>
                    )}
                  </button>

                  {currentVideo?.url && (
                    <a
                      href={currentVideo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[11px] font-semibold text-zinc-300 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Open Externally</span>
                    </a>
                  )}

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0c1914] hover:bg-[#14532d] border border-emerald-900 text-[11px] font-bold text-emerald-400 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Send Note / Revision</span>
                  </a>
                </div>
              </div>
            </div>

            {/* DIRECTOR NOTES (Desktop: under player) */}
            {project.director_notes && (
              <div className="hidden lg:block mt-6 bg-[#0A0A0A] border border-zinc-800 rounded-lg p-5">
                <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-sky-400 uppercase tracking-widest mb-2">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Director Notes</span>
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
                  {project.director_notes}
                </p>
              </div>
            )}
          </div>

          {/* RIGHT / BOTTOM: NUMBERED PLAYLIST + SEARCH */}
          {videoList.length > 1 && (
            <div className="lg:col-span-4 bg-[#0A0A0A] border border-zinc-800 rounded-lg overflow-hidden flex flex-col">
              <div className="p-3.5 border-b border-zinc-800 bg-zinc-950">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold text-zinc-300 uppercase tracking-widest">
                    Playlist ({filteredVideos.length})
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">Tap to play</span>
                </div>

                {/* Auto-show search bar when project has more than 6 clips */}
                {videoList.length > 6 && (
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter clips by name..."
                      className="w-full pl-8 pr-3 py-2 bg-black border border-zinc-800 rounded text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                )}
              </div>

              <div className="divide-y divide-zinc-900 lg:max-h-[540px] lg:overflow-y-auto">
                {filteredVideos.length === 0 ? (
                  <div className="p-6 text-center text-xs text-zinc-500">
                    No clips match "{searchQuery}"
                  </div>
                ) : (
                  filteredVideos.map((vid) => {
                    const isActive = vid.originalIndex === selectedVideoIndex;
                    return (
                      <div
                        key={vid.originalIndex}
                        onClick={() => handleSelectVideo(vid.originalIndex)}
                        className={`flex items-center justify-between gap-3 px-3.5 py-3 cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-sky-950/50 border-l-2 border-l-sky-400'
                            : 'hover:bg-zinc-900/70 border-l-2 border-l-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`text-xs font-mono font-bold shrink-0 w-6 ${
                              isActive ? 'text-sky-400' : 'text-zinc-500'
                            }`}
                          >
                            {isActive ? (
                              <Play className="w-3.5 h-3.5 fill-sky-400 text-sky-400" />
                            ) : (
                              padIndex(vid.originalIndex + 1)
                            )}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`text-xs sm:text-sm font-bold truncate ${
                                isActive ? 'text-white' : 'text-zinc-300'
                              }`}
                            >
                              {vid.title || `Deliverable ${vid.originalIndex + 1}`}
                            </p>
                            {isActive && (
                              <span className="text-[9.5px] font-mono text-sky-400 uppercase tracking-wider">
                                Playing now
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => handleCopyClipLink(vid.originalIndex, e)}
                          title="Copy direct link to this clip"
                          className="p-1.5 rounded text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors shrink-0 cursor-pointer"
                        >
                          {copiedIndex === vid.originalIndex ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Share2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* DIRECTOR NOTES (Mobile placement: cleanly at the bottom) */}
        {project.director_notes && (
          <div className="block lg:hidden mt-6 bg-[#0A0A0A] border border-zinc-800 rounded-lg p-5">
            <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-sky-400 uppercase tracking-widest mb-2">
              <FileText className="w-3.5 h-3.5" />
              <span>Director Notes</span>
            </div>
            <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
              {project.director_notes}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientPortal;