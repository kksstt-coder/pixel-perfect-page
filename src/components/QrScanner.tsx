import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const GOLD = "#f2c744";
const MAX_SCAN_SIZE = 640;

export function QrScanner({
  onResult,
  onClose,
}: {
  onResult: (text: string) => void;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stopped = false;
    let stream: MediaStream | null = null;
    let frame = 0;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    const start = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("unsupported");
        }
        const { default: jsQR } = await import("jsqr");
        const media = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
        if (stopped) {
          media.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = media;
        const video = videoRef.current;
        if (!video) return;
        video.srcObject = media;
        await video.play();

        const tick = () => {
          if (stopped) return;
          const vw = video.videoWidth;
          const vh = video.videoHeight;
          if (ctx && video.readyState >= 2 && vw > 0 && vh > 0) {
            const scale = Math.min(1, MAX_SCAN_SIZE / Math.max(vw, vh));
            const w = Math.round(vw * scale);
            const h = Math.round(vh * scale);
            canvas.width = w;
            canvas.height = h;
            ctx.drawImage(video, 0, 0, w, h);
            const image = ctx.getImageData(0, 0, w, h);
            const code = jsQR(image.data, w, h, { inversionAttempts: "attemptBoth" });
            if (code && code.data.trim() !== "") {
              onResultRef.current(code.data);
              return;
            }
          }
          frame = requestAnimationFrame(tick);
        };
        tick();
      } catch (e) {
        if (stopped) return;
        const name = e instanceof Error ? e.name : "";
        setError(
          name === "NotAllowedError" || name === "SecurityError"
            ? "Camera access was not allowed. Please allow the camera and try again."
            : "The camera is not available on this device.",
        );
      }
    };
    void start();

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Scan QR Code"
      className="fixed inset-0 z-50 flex justify-center bg-[#02061c]"
    >
      <div className="relative flex h-full w-full max-w-[430px] flex-col overflow-hidden bg-black text-white">
        <video
          ref={videoRef}
          playsInline
          muted
          className="absolute inset-0 h-full w-full object-cover"
        />

        <header className="relative grid grid-cols-[40px_minmax(0,1fr)_40px] items-center px-[18px] pt-3">
          <span />
          <h2 className="truncate text-center text-[18px] font-semibold leading-none">
            Scan QR Code
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scanner"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0d1440]"
          >
            <X className="h-5 w-5" strokeWidth={2.5} />
          </button>
        </header>

        <div className="relative flex flex-1 flex-col items-center justify-center gap-5 px-6">
          {error ? (
            <p
              role="alert"
              className="rounded-2xl border border-white/15 bg-[#0a1036] px-5 py-4 text-center text-[14px] leading-[1.4]"
            >
              {error}
            </p>
          ) : (
            <>
              <div className="relative aspect-square w-[72%]">
                {(
                  [
                    "left-0 top-0 border-l-[3px] border-t-[3px] rounded-tl-2xl",
                    "right-0 top-0 border-r-[3px] border-t-[3px] rounded-tr-2xl",
                    "left-0 bottom-0 border-l-[3px] border-b-[3px] rounded-bl-2xl",
                    "right-0 bottom-0 border-r-[3px] border-b-[3px] rounded-br-2xl",
                  ] as const
                ).map((corner) => (
                  <span
                    key={corner}
                    className={`absolute h-9 w-9 ${corner}`}
                    style={{ borderColor: GOLD }}
                  />
                ))}
              </div>
              <p className="rounded-full bg-[#0a1036] px-4 py-2 text-center text-[13px] text-[#c5cbea]">
                Point the camera at the wallet QR code
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
