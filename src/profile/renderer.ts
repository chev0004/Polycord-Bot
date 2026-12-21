import { Worker } from "node:worker_threads";
import { errorMessage } from "../utils/errorMessage.js";
import type { CardLookup } from "./lookup.js";
import type { ClockedCard } from "./stamp.js";
import type { RenderResponse } from "./worker.js";

const MAX_QUEUE = 8;
const JOB_DEADLINE_MS = 30_000;

type Rendered = Extract<RenderResponse, { ok: true }>;
type Job = {
  id: number;
  lookup: CardLookup;
  fallbackAvatarUrl?: string;
  fps?: number;
  stored?: ClockedCard;
  queued: number;
  started?: number;
  resolve: (result: Rendered & { queue: number }) => void;
  reject: (error: Error) => void;
};

const describeJob = ({ discordCard, targetLanguages }: CardLookup) =>
  `${discordCard ?? "default"}, ${Array.isArray(targetLanguages) ? targetLanguages.length : 1} targets`;

export class CardRenderer {
  private worker: Worker | undefined;
  private ready: Promise<number> | undefined;
  private warm = false;
  private queue: Job[] = [];
  private active: Job | undefined;
  private next = 0;
  private deadline: NodeJS.Timeout | undefined;

  constructor(
    private workerUrl = new URL("./worker.js", import.meta.url),
    private deadlineMs = JOB_DEADLINE_MS,
  ) {}

  start() {
    this.ready ??= new Promise<number>((resolve, reject) => {
      const worker = new Worker(this.workerUrl);
      this.worker = worker;
      worker.on("message", (message: RenderResponse | { ready: number }) => {
        if ("ready" in message) {
          this.warm = true;
          resolve(message.ready);
          this.pump();
        } else this.finish(message);
      });
      worker.on("error", (error: Error) => {
        console.error("Card worker failed:", errorMessage(error));
        reject(error);
        this.crash(error);
      });
      worker.on("exit", (code) => {
        const error = new Error(`Card worker exited with ${code}`);
        reject(error);
        this.crash(error);
      });
      worker.postMessage("warm");
    });
    return this.ready;
  }

  get idle() {
    return this.warm && !this.active && this.queue.length === 0;
  }

  render(
    lookup: CardLookup,
    fallbackAvatarUrl?: string,
    fps?: number,
    stored?: ClockedCard,
  ) {
    if (!this.warm) return Promise.reject(new Error("Card worker is warming"));
    if (this.queue.length >= MAX_QUEUE)
      return Promise.reject(new Error("Card queue is full"));
    return new Promise<Rendered & { queue: number }>((resolve, reject) => {
      this.queue.push({
        id: this.next++,
        lookup,
        fallbackAvatarUrl,
        fps,
        stored,
        queued: performance.now(),
        resolve,
        reject,
      });
      this.pump();
    });
  }

  private pump() {
    if (this.active || !this.warm || !this.worker) return;
    const job = this.queue.shift();
    if (!job) return;
    this.active = job;
    job.started = performance.now();
    this.deadline = setTimeout(
      () =>
        this.crash(
          new Error(
            `Card render timed out after ${this.deadlineMs} ms (${describeJob(job.lookup)})`,
          ),
        ),
      this.deadlineMs,
    );
    this.worker.postMessage({
      id: job.id,
      lookup: job.lookup,
      fallbackAvatarUrl: job.fallbackAvatarUrl,
      fps: job.fps,
      stored: job.stored,
    });
  }

  private finish(message: RenderResponse) {
    const job = this.active;
    if (!job || job.id !== message.id) return;
    clearTimeout(this.deadline);
    this.active = undefined;
    if (message.ok) {
      job.resolve({
        ...message,
        queue: Math.round((job.started ?? job.queued) - job.queued),
      });
    } else job.reject(new Error("Card render failed"));
    this.pump();
  }

  private async crash(error: Error) {
    clearTimeout(this.deadline);
    const failed = [this.active, ...this.queue].filter(Boolean) as Job[];
    this.active = undefined;
    this.queue = [];
    const worker = this.worker;
    this.worker = undefined;
    this.ready = undefined;
    this.warm = false;
    worker?.removeAllListeners();
    for (const job of failed) job.reject(error);
    await worker?.terminate().catch(() => {});
    this.start().catch(() => {});
  }
}

export const cardRenderer = new CardRenderer();
