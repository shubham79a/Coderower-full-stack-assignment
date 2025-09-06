import morgan from "morgan";
import helmet from "helmet";

function setupMiddleware(app) {
  app.use(helmet());
  app.use(morgan("dev"));
}

export default setupMiddleware;
