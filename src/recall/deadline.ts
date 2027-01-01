export class RecallError extends Error {
  constructor(readonly code: string) { super(code); }
}

export function reasonOf(error: unknown, fallback = 'model-request-failed') {
  if (error instanceof RecallError) return error.code;
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === 'string' && /^(?:http-\d{3}|network-error|timeout|aborted|proxy-blocked|invalid-endpoint|missing-credential|invalid-response)$/.test(code)
    ? code : fallback;
}

export interface Budget {
  signal: AbortSignal;
  deadline: number;
}

export function checkBudget({ signal, deadline }: Budget) {
  if (performance.now() >= deadline || Number.isNaN(deadline)) throw new RecallError('timeout');
  if (signal.aborted) throw new RecallError('cancelled');
}

// A host may ignore abort. Race its promise as well as propagating cancellation to it.
export async function withinBudget<T>(budget: Budget, work: (signal: AbortSignal) => Promise<T>): Promise<T> {
  checkBudget(budget);
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let cancel: () => void;
  const stopped = new Promise<never>((_, reject) => {
    const stop = (reason: string) => {
      reject(new RecallError(reason));
      controller.abort();
    };
    cancel = () => stop('cancelled');
    budget.signal.addEventListener('abort', cancel, { once: true });
    if (Number.isFinite(budget.deadline)) {
      timer = setTimeout(() => stop('timeout'), Math.ceil(budget.deadline - performance.now()));
    }
  });
  try {
    const value = await Promise.race([stopped, work(controller.signal)]);
    checkBudget(budget);
    return value;
  } finally {
    clearTimeout(timer);
    budget.signal.removeEventListener('abort', cancel!);
    controller.abort();
  }
}

export async function parallelFor(count: number, limit: number, work: (index: number) => Promise<void>) {
  let next = 0;
  async function worker() {
    while (next < count) await work(next++);
  }
  await Promise.all(Array.from({ length: Math.min(count, limit) }, worker));
}
