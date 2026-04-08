// Skeleton connections for drawing body lines
const POSE_CONNECTIONS: [number, number][] = [
  [11, 12], [11, 13], [13, 15], [12, 14], [14, 16],
  [11, 23], [12, 24], [23, 24], [23, 25], [24, 26],
  [25, 27], [26, 28], [27, 29], [28, 30], [29, 31], [30, 32],
  [15, 17], [15, 19], [15, 21], [16, 18], [16, 20], [16, 22],
];

export class PoseDetector {
  private pose: any = null;
  private camera: any = null;
  private videoEl: HTMLVideoElement;
  private canvasEl: HTMLCanvasElement | null = null;
  private onResultsCb: (results: any) => void;
  private animFrameId: number | null = null;
  private isRunning = false;

  constructor(
    videoElement: HTMLVideoElement,
    canvasElement: HTMLCanvasElement | null,
    onResults: (results: any) => void
  ) {
    this.videoEl = videoElement;
    this.canvasEl = canvasElement;
    this.onResultsCb = onResults;

    if (typeof window === "undefined") return;

    const Pose = (window as any).Pose;
    const Camera = (window as any).Camera;

    if (!Pose || !Camera) {
      console.warn("MediaPipe Pose/Camera not loaded on window yet. Retrying in 1s...");
      setTimeout(() => this.init(), 1000);
      return;
    }

    this.init();
  }

  private init() {
    const Pose = (window as any).Pose;
    const Camera = (window as any).Camera;

    if (!Pose || !Camera) {
      console.error("MediaPipe Pose/Camera still not available.");
      return;
    }

    this.pose = new Pose({
      locateFile: (file: string) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
    });

    this.pose.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      enableSegmentation: false,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    this.pose.onResults((results: any) => {
      this.drawResults(results);
      this.onResultsCb(results);
    });

    this.camera = new Camera(this.videoEl, {
      onFrame: async () => {
        if (this.pose && this.isRunning) {
          try {
            await this.pose.send({ image: this.videoEl });
          } catch (e) {
            // Ignore frame send errors
          }
        }
      },
      width: 640,
      height: 480,
    });
  }

  private drawResults(results: any) {
    if (!this.canvasEl) return;
    const ctx = this.canvasEl.getContext("2d");
    if (!ctx) return;

    const w = this.canvasEl.width;
    const h = this.canvasEl.height;

    ctx.save();
    ctx.clearRect(0, 0, w, h);

    // Draw the camera feed onto the canvas (mirrored for selfie view)
    if (results.image) {
      ctx.save();
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(results.image, 0, 0, w, h);
      ctx.restore();
    }

    // Draw a subtle dark overlay for contrast
    ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
    ctx.fillRect(0, 0, w, h);

    if (results.poseLandmarks) {
      // Draw skeleton connections
      ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
      ctx.lineWidth = 2;
      for (const [a, b] of POSE_CONNECTIONS) {
        const pA = results.poseLandmarks[a];
        const pB = results.poseLandmarks[b];
        if (pA && pB && pA.visibility > 0.3 && pB.visibility > 0.3) {
          ctx.beginPath();
          ctx.moveTo((1 - pA.x) * w, pA.y * h); // mirrored
          ctx.lineTo((1 - pB.x) * w, pB.y * h);
          ctx.stroke();
        }
      }

      // Draw landmark dots
      for (let i = 0; i < results.poseLandmarks.length; i++) {
        const lm = results.poseLandmarks[i];
        if (lm.visibility < 0.3) continue;
        const x = (1 - lm.x) * w; // mirrored
        const y = lm.y * h;

        // Glow
        ctx.shadowColor = "#d946ef";
        ctx.shadowBlur = 8;
        ctx.fillStyle = "#d946ef";
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fill();

        // White border
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  public start() {
    this.isRunning = true;
    this.camera?.start();
  }

  public stop() {
    this.isRunning = false;
    this.camera?.stop();
    if (this.canvasEl) {
      const ctx = this.canvasEl.getContext("2d");
      ctx?.clearRect(0, 0, this.canvasEl.width, this.canvasEl.height);
    }
  }

  public destroy() {
    this.stop();
    if (this.pose) {
      try { this.pose.close(); } catch (e) { /* ignore */ }
    }
  }
}
