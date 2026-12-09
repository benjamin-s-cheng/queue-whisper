import { Router } from "express";
import * as store from "./store.js";

export const router = Router();

router.post("/", (req, res, next) => {
  try {
    res.status(201).json(store.save(req.body || {}));
  } catch (error) {
    next(error);
  }
});

router.post("/:externalId/close", (req, res, next) => {
  try {
    res.json(store.close(req.params.externalId, req.body?.detail || ""));
  } catch (error) {
    next(error);
  }
});

router.post("/:externalId/reopen", (req, res, next) => {
  try {
    res.json(store.reopen(req.params.externalId));
  } catch (error) {
    next(error);
  }
});

router.post("/:externalId/assign", (req, res, next) => {
  try {
    res.json(store.assign(req.params.externalId, req.body?.lane || ""));
  } catch (error) {
    next(error);
  }
});

router.get("/", (req, res, next) => {
  try {
    const openOnly = req.query.open !== "false";
    const limit = Number(req.query.limit || 20);
    res.json(store.search(req.query.q || "", openOnly, limit));
  } catch (error) {
    next(error);
  }
});

router.get("/:externalId", (req, res, next) => {
  try {
    res.json(store.get(req.params.externalId));
  } catch (error) {
    next(error);
  }
});

router.post("/sweep", (req, res, next) => {
  try {
    res.json({ closed: store.sweep() });
  } catch (error) {
    next(error);
  }
});

store.seed();
