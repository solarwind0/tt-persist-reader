type Lane = 'history' | 'selection' | 'running';
export type IsCurrent = () => boolean;

export class OperationGuard {
  private readonly counters = { history: 0, selection: 0, running: 0 };
  private chatEpoch = 0;
  private disposed = false;

  get active(): boolean {
    return !this.disposed;
  }

  begin(lane: Lane): IsCurrent {
    const revision = ++this.counters[lane];
    const epoch = this.chatEpoch;
    return () => !this.disposed && epoch === this.chatEpoch && revision === this.counters[lane];
  }

  changeChat(): number {
    return ++this.chatEpoch;
  }

  dispose(): void {
    this.disposed = true;
  }
}
