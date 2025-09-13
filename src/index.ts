import { createApp } from "@/app";
import { config } from "@/config";

(async () => {
  const app = await createApp();
  app.listen(config.PORT, async () => {
    console.log(`Server running on port ${config.PORT}`);
  });
})();
