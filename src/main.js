import { App } from "./aplication/app.js";
import { logger } from "./aplication/logger.js";
const port = 3000
App.listen(port, () => {
    logger.info(`Server is running on port ${port} `);
});
