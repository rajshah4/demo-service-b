import { LegacyClient } from '@rajshah4/demo-shared-lib';

export function buildGreeting(): string {
  const client = new LegacyClient();
  return `service-b: ${client.getMessage()}`;
}
