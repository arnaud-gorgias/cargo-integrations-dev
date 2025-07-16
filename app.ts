import express, {
  type NextFunction,
  type Response,
  type Request,
  Router,
} from "express";
import type { Logger } from "winston";
import bodyParser from "body-parser";
import cors from "cors";
import type { Integration } from "./types";
import { config } from "./config";
import { buildIntegration } from "./src";

type Dependencies = {
  logger: Logger;
};

const createIntegrationRouter = (integration: Integration) => {
  const router = Router();

  router.get("/manifest", async (req, res) => {
    res.json(integration.manifest);
  });

  router.post("/authenticate", async (req, res) => {
    const result = await integration.authenticate(req.body);
    res.json(result);
  });

  router.post("/listUsers", async (req, res) => {
    if (integration.listUsers === undefined) {
      res.status(404);
      return;
    }

    const result = await integration.listUsers(req.body);
    res.json(result);
  });

  router.post("/actions/:slug/validate", async (req, res) => {
    const { slug } = req.params;

    if (integration.actions[slug] === undefined) {
      res.status(404);
      return;
    }

    const result = await integration.actions[slug].validate(req.body);
    res.json(result);
  });

  router.post("/actions/:slug/execute", async (req, res) => {
    const { slug } = req.params;

    if (integration.actions[slug] === undefined) {
      res.status(404);
      return;
    }

    const result = await integration.actions[slug].execute(req.body);
    res.json(result);
  });

  router.post("/model/fetch", async (req, res) => {
    if (integration.model === undefined) {
      res.status(404);
      return;
    }

    const result = await integration.model.fetch(req.body);
    res.json(result);
  });

  router.post("/model/count", async (req, res) => {
    if (
      integration.model === undefined ||
      integration.model.count === undefined
    ) {
      res.status(404);
      return;
    }

    const result = await integration.model.count(req.body);
    res.json(result);
  });

  router.post("/autocomplete", async (req, res) => {
    if (integration.autocomplete === undefined) {
      res.status(404);
      return;
    }

    const result = await integration.autocomplete(req.body);
    res.json(result);
  });

  router.post("/getDynamicSchema", async (req, res) => {
    if (integration.getDynamicSchema === undefined) {
      res.status(404);
      return;
    }

    const result = await integration.getDynamicSchema(req.body);
    res.json(result);
  });

  router.post("/completeOauth", async (req, res) => {
    if (integration.completeOauth === undefined) {
      res.status(404);
      return;
    }

    const result = await integration.completeOauth(req.body);
    res.json(result);
  });

  return router;
};

export const buildApp = (dependencies: Dependencies) => {
  const { logger } = dependencies;

  const app = express();

  app.use(bodyParser.json());
  app.use(cors());

  for (const integrationSlug of config.integrations) {
    try {
      const integration = buildIntegration(integrationSlug);
      const integrationRouter = createIntegrationRouter(integration);

      app.use(`/${integrationSlug}`, integrationRouter);

      logger.info(`Integration mounted: ${integrationSlug}`);
    } catch (error) {
      logger.error(`Failed to mount integration ${integrationSlug}:`, error);
    }
  }

  // Health check endpoint
  app.get("/health", (req, res) => {
    res.json({ status: "ok", integrations: config.integrations });
  });

  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    logger.error(err);
    res.status(500).json({
      errorMessage: "Internal Server Error",
    });
  });

  return app;
};
