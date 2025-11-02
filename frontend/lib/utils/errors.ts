export function isUserRejection(error: any): boolean {
    const message = error?.message?.toLowerCase() || '';
    return (
      message.includes('user rejected') ||
      message.includes('user denied') ||
      message.includes('user cancelled') ||
      error?.code === 4001
    );
  }