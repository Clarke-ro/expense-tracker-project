import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis'
import "dotenv/config";


const rateLimiter = new Ratelimit({
  redis:Redis.fromEnv(),
  limiter:Ratelimit.slidingWindow(100, '60s'),
});
export default rateLimiter;

