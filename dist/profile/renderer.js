import { Worker } from "node:worker_threads";
import { errorMessage } from "../utils/errorMessage.js";
const MAX_QUEUE = 8;
const JOB_DEADLINE_MS = 8000;
class CardRenderer {
    worker;
    ready;
    queue = [];
    active;
    next = 0;
    deadline;
    start() {
        this.ready ??= new Promise((resolve, reject) => {
            const worker = new Worker(new URL("./worker.js", import.meta.url));
            this.worker = worker;
            worker.on("message", (message) => {
                if ("ready" in message)
                    resolve(message.ready);
                else
                    this.finish(message);
            });
            worker.on("error", (error) => {
                console.error("Card worker failed:", errorMessage(error));
                reject(error);
                this.crash(error);
            });
            worker.on("exit", (code) => {
                reject(new Error(`Card worker exited with ${code}`));
                this.crash(new Error(`Card worker exited with ${code}`));
            });
            worker.postMessage("warm");
        });
        return this.ready;
    }
    render(lookup, fallbackAvatarUrl) {
        if (this.queue.length >= MAX_QUEUE)
            return Promise.reject(new Error("Card queue is full"));
        return new Promise((resolve, reject) => {
            this.queue.push({
                id: this.next++,
                lookup,
                fallbackAvatarUrl,
                queued: performance.now(),
                resolve,
                reject,
            });
            this.pump();
        });
    }
    pump() {
        if (this.active || !this.worker)
            return;
        const job = this.queue.shift();
        if (!job)
            return;
        this.active = job;
        job.started = performance.now();
        this.deadline = setTimeout(() => this.crash(new Error("Card render timed out")), JOB_DEADLINE_MS);
        this.worker.postMessage({
            id: job.id,
            lookup: job.lookup,
            fallbackAvatarUrl: job.fallbackAvatarUrl,
        });
    }
    finish(message) {
        const job = this.active;
        if (!job || job.id !== message.id)
            return;
        clearTimeout(this.deadline);
        this.active = undefined;
        if (message.ok) {
            job.resolve({
                ...message,
                queue: Math.round((job.started ?? job.queued) - job.queued),
            });
        }
        else
            job.reject(new Error("Card render failed"));
        this.pump();
    }
    crash(error) {
        clearTimeout(this.deadline);
        const failed = [this.active, ...this.queue].filter(Boolean);
        this.active = undefined;
        this.queue = [];
        const worker = this.worker;
        this.worker = undefined;
        this.ready = undefined;
        worker?.removeAllListeners();
        worker?.terminate().catch(() => { });
        for (const job of failed)
            job.reject(error);
        this.start().catch(() => { });
    }
}
export const cardRenderer = new CardRenderer();
