"use client";

import { useEffect, useRef, useState } from "react";
import { AudioLines, LoaderCircle, Mic, MicOff, Phone, PhoneOff, ShieldCheck, Waves } from "lucide-react";

type CallStatus = "idle" | "connecting" | "connected" | "ending" | "ended" | "error";
type DemoAssistant = { name: string; businessName: string; dialect: "jo" | "sa" | "eg" | "msa"; personality: string; welcomeMessage: string; instructions: string };
const defaultAssistant: DemoAssistant = { name: "موظف صوتي", businessName: "نشاطك التجاري", dialect: "jo", personality: "ودود، لبق، واضح، ومباشر", welcomeMessage: "أهلاً وسهلاً فيك! كيف بقدر أساعدك اليوم؟", instructions: "" };

export function VoiceCall() {
  const [status, setStatus] = useState<CallStatus>("idle");
  const [message, setMessage] = useState("اضغط على الزر وابدأ محادثتك مع موظفك الصوتي.");
  const [error, setError] = useState("");
  const [muted, setMuted] = useState(false);
  const peerRef = useRef<RTCPeerConnection | null>(null);
  const channelRef = useRef<RTCDataChannel | null>(null);
  const microphoneRef = useRef<MediaStream | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const endingRef = useRef(false);

  function cleanup() {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
    endingRef.current = false;
    microphoneRef.current?.getTracks().forEach((track) => track.stop());
    microphoneRef.current = null;
    channelRef.current?.close();
    channelRef.current = null;
    peerRef.current?.close();
    peerRef.current = null;
    if (audioRef.current) audioRef.current.srcObject = null;
    setMuted(false);
  }

  useEffect(() => () => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    microphoneRef.current?.getTracks().forEach((track) => track.stop());
    channelRef.current?.close();
    peerRef.current?.close();
  }, []);

  async function startCall() {
    setError("");
    setStatus("connecting");
    setMessage("جاري تجهيز الاتصال... اسمح باستخدام الميكروفون إذا طُلب منك.");
    try {
      const peer = new RTCPeerConnection();
      peerRef.current = peer;
      peer.addEventListener("track", (event) => {
        if (audioRef.current) {
          audioRef.current.srcObject = new MediaStream([event.track]);
          void audioRef.current.play().catch(() => setMessage("الاتصال جاهز. اضغط تشغيل الصوت إذا لم تسمع الموظف."));
        }
      });

      const microphone = await navigator.mediaDevices.getUserMedia({ audio: true });
      microphoneRef.current = microphone;
      microphone.getAudioTracks().forEach((track) => peer.addTrack(track, microphone));

      const channel = peer.createDataChannel("oai-events");
      channelRef.current = channel;
      channel.addEventListener("message", (event: MessageEvent<string>) => {
        try {
          const payload = JSON.parse(event.data) as { type?: string; session?: { id?: string } };
          if (payload.type === "session.started") {
            setStatus("connected");
            setMessage("أنت متصل الآن. احكي بشكل طبيعي، والموظف رح يرد عليك.");
          } else if (payload.type === "session.closed") {
            cleanup();
            setStatus("ended");
            setMessage("انتهت المكالمة. تقدر تبدأ مكالمة جديدة بأي وقت.");
          }
        } catch {
          // Ignore non-JSON events; media continues over WebRTC.
        }
      });

      channel.addEventListener("close", () => {
        if (endingRef.current) return;
        if (peerRef.current) {
          cleanup();
          setStatus("ended");
          setMessage("انقطع الاتصال.");
        }
      });

      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);
      if (peer.iceGatheringState !== "complete") {
        await new Promise<void>((resolve, reject) => {
          const timeout = window.setTimeout(() => {
            peer.removeEventListener("icegatheringstatechange", onStateChange);
            reject(new Error("انتهت مهلة تجهيز الاتصال. حاول مرة ثانية."));
          }, 12000);
          function onStateChange() {
            if (peer.iceGatheringState !== "complete") return;
            window.clearTimeout(timeout);
            peer.removeEventListener("icegatheringstatechange", onStateChange);
            resolve();
          }
          peer.addEventListener("icegatheringstatechange", onStateChange);
          onStateChange();
        });
      }

      const sdp = peer.localDescription?.sdp;
      if (!sdp) throw new Error("تعذر تجهيز بيانات الاتصال.");
      const response = await fetch("/api/live/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sdp, assistant: (() => { try { const saved = localStorage.getItem("sawt-demo-assistant"); return saved ? { ...defaultAssistant, ...JSON.parse(saved) } : defaultAssistant; } catch { return defaultAssistant; } })() }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "تعذر بدء المكالمة.");
      if (typeof result.transport?.sdp !== "string") throw new Error("استجابة الاتصال غير مكتملة.");
      await peer.setRemoteDescription({ type: "answer", sdp: result.transport.sdp });
      setMessage("تم إنشاء الاتصال. لحظات ويبدأ الموظف بالاستماع...");
    } catch (err) {
      cleanup();
      setStatus("error");
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع.");
      setMessage("لم نتمكن من بدء المكالمة.");
    }
  }

  function endCall() {
    const channel = channelRef.current;
    if (channel?.readyState === "open") {
      endingRef.current = true;
      setStatus("ending");
      setMessage("جاري إنهاء المكالمة...");
      channel.send(JSON.stringify({ type: "session.close" }));
      closeTimerRef.current = window.setTimeout(() => {
        cleanup();
        setStatus("ended");
        setMessage("انتهت المكالمة.");
      }, 15000);
    } else {
      cleanup();
      setStatus("ended");
      setMessage("انتهت المكالمة.");
    }
  }

  function toggleMute() {
    const next = !muted;
    microphoneRef.current?.getAudioTracks().forEach((track) => { track.enabled = !next; });
    setMuted(next);
  }

  const busy = status === "connecting" || status === "ending";
  const active = status === "connected" || status === "ending";

  return (
    <section className="w-full max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 text-center shadow-2xl shadow-violet-950/20 backdrop-blur-xl md:p-9">
      <div className="relative mx-auto mb-8 grid h-44 w-44 place-items-center">
        {status === "connected" && <><div className="absolute inset-0 rounded-full border border-violet-300/30 animate-ping"/><div className="absolute inset-3 rounded-full border border-indigo-300/20 animate-pulse"/></>}
        <div className={`relative grid h-32 w-32 place-items-center rounded-full border border-violet-300/20 bg-gradient-to-br from-violet-500/30 via-indigo-500/20 to-cyan-400/10 shadow-[0_0_80px_rgba(139,124,255,.22)] transition-all duration-500 ${active ? "scale-105" : ""}`}>
          {busy ? <LoaderCircle size={42} className="animate-spin text-violet-200"/> : <AudioLines size={48} className={active ? "text-violet-100" : "text-violet-200"}/>}
        </div>
        <div className="absolute bottom-1 right-5 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-[#111827] text-emerald-300"><Waves size={17}/></div>
      </div>

      <div className="mb-2 flex items-center justify-center gap-2 text-xs font-semibold text-violet-300"><span className={`h-2 w-2 rounded-full ${status === "connected" ? "bg-emerald-400" : status === "error" ? "bg-rose-400" : "bg-violet-300"}`}/>{status === "connected" ? "متصل" : status === "connecting" ? "جاري الاتصال" : status === "ending" ? "إنهاء الاتصال" : status === "error" ? "تعذر الاتصال" : status === "ended" ? "انتهت المكالمة" : "جاهز للمكالمة"}</div>
      <h2 className="text-2xl font-black">احكي مع موظفك الصوتي</h2>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-slate-400">{message}</p>
      {error && <p role="alert" className="mt-4 rounded-xl border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200">{error}</p>}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {!active && <button onClick={startCall} disabled={busy} className="inline-flex min-w-44 items-center justify-center gap-2 rounded-full bg-gradient-to-l from-violet-500 to-indigo-500 px-7 py-3.5 text-sm font-bold shadow-lg shadow-violet-950/30 transition hover:brightness-110 disabled:opacity-60"><Phone size={17}/> {busy ? "جاري الاتصال..." : "ابدأ المكالمة"}</button>}
        {status === "connected" && <><button onClick={toggleMute} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-5 py-3 text-sm font-semibold transition hover:bg-white/10">{muted ? <MicOff size={17}/> : <Mic size={17}/>} {muted ? "إلغاء الكتم" : "كتم الميكروفون"}</button><button onClick={endCall} className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-rose-400"><PhoneOff size={17}/> إنهاء المكالمة</button></>}
        {status === "ending" && <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-slate-300"><LoaderCircle size={16} className="animate-spin"/> انتظر قليلاً</span>}
        {status === "error" && <button onClick={startCall} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-violet-100"><Phone size={16}/> حاول مرة ثانية</button>}
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-[11px] text-slate-500"><ShieldCheck size={14}/> مفتاح OpenAI يبقى على الخادم ولا يُرسل للمتصفح</div>
      <audio ref={audioRef} autoPlay className="hidden"/>
    </section>
  );
}
