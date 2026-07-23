import { env } from './app/config/env';
import { app } from './app/app';

app.listen(env.PORT, () => {
  console.log(`🚀 Trip Service running on port ${env.PORT}`);
});