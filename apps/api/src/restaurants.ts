import { Router, type Router as RouterType } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { prisma } from "@repo/db";
import { auth } from "./auth.js";

export const restaurantsRouter: RouterType = Router();

// Every route here requires an authenticated staff owner. The resolved user id
// is stashed on res.locals for the handlers below.
restaurantsRouter.use(async (req, res, next) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });
  if (!session) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  res.locals.userId = session.user.id;
  next();
});

// List the current owner's restaurants.
restaurantsRouter.get("/", async (_req, res) => {
  const restaurants = await prisma.restaurant.findMany({
    where: { ownerId: res.locals.userId },
    orderBy: { createdAt: "asc" },
  });
  res.json({ restaurants });
});

// Create a restaurant. Currency is server-fixed to SAR; vatRate is
// owner-configurable (percentage points, 0–100).
restaurantsRouter.post("/", async (req, res) => {
  const { name, vatRate } = req.body ?? {};

  if (typeof name !== "string" || name.trim().length === 0) {
    res.status(400).json({ error: "name is required" });
    return;
  }

  const vat = vatRate === undefined ? 15 : Number(vatRate);
  if (!Number.isFinite(vat) || vat < 0 || vat > 100) {
    res.status(400).json({ error: "vatRate must be a number between 0 and 100" });
    return;
  }

  const restaurant = await prisma.restaurant.create({
    data: {
      ownerId: res.locals.userId,
      name: name.trim(),
      vatRate: vat,
      currency: "SAR",
    },
  });

  res.status(201).json({ restaurant });
});
