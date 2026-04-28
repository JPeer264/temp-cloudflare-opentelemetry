import { trace } from '@opentelemetry/api';

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    console.log(trace.getActiveSpan());
    return new Response('Hello World!');
  },
} satisfies ExportedHandler<Env>;

interface Env {}
