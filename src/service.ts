import { ApiClient } from '@rajshah4/demo-shared-lib';

export function buildGreeting(): string {
  const client = new ApiClient();
  return `service-b: ${client.getMessage()}`;
}
