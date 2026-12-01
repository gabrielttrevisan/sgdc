import express, { Router } from "express";
import cors from "cors";
import { env } from "./config/env.js";
import notFoundHandler from "./routes/404.route.js";
import beneficiariesRouter from "./routes/beneficiaries.route.js";
import citiesRouter from "./routes/cities.route.js";
import salasRouter from "./routes/sala.route.js";
import allocationTypesRouter from "./routes/allocationTypes.route.js";
import allocationsRouter from "./routes/allocations.route.js";
import measuringUnitsRouter from "./routes/measuringUnits.route.js";
import familyRouter from "./routes/family.route.js";
import volunteersRouter from "./routes/volunteers.route.js";
import router from "./routes/donors.js";
import productsRouter from "./routes/products.route.js";
import userRouter from "./routes/user.route.js";
import auth from "./middlewares/auth.js";
import authRouter from "./routes/auth.route.js";
import rolesRouter from "./routes/roles.route.js";

import arrecadacaoRouter from "./routes/arrecadacao.route.js";

import billsRouter from "./routes/bill.route.js";
import inStockProductsRouter from "./routes/inStockProducts.route.js";
import attendanceRouter from "./routes/attendance.route.js";
import donationsRouter from "./routes/donations.route.js";
import discardsRouter from "./routes/discards.route.js";
import goalsRouter from "./routes/goals.route.js";
import reportsRouter from "./routes/reports.route.js";

const app = express();

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());
app.use("/auth", authRouter);

const protectedRoutes = Router();

protectedRoutes.use("/", auth);
protectedRoutes.use("/beneficiaries", beneficiariesRouter);
protectedRoutes.use("/cities", citiesRouter);
protectedRoutes.use("/salas", salasRouter);
protectedRoutes.use("/allocation-types", allocationTypesRouter);
protectedRoutes.use("/allocations", allocationsRouter);
protectedRoutes.use("/measuring-units", measuringUnitsRouter);
protectedRoutes.use("/families", familyRouter);
protectedRoutes.use("/attendances", attendanceRouter);
protectedRoutes.use("/donations", donationsRouter);
protectedRoutes.use("/discards", discardsRouter);
protectedRoutes.use("/volunteers", volunteersRouter);
protectedRoutes.use("/donors", router);
protectedRoutes.use("/products", productsRouter);
protectedRoutes.use("/users", userRouter);
protectedRoutes.use("/roles", rolesRouter);
protectedRoutes.use("/arrecadacoes", arrecadacaoRouter);
protectedRoutes.use("/bills", billsRouter);
protectedRoutes.use("/in-stock-products", inStockProductsRouter);
protectedRoutes.use("/goals", goalsRouter);
protectedRoutes.use("/reports", reportsRouter);

app.use("/", protectedRoutes);
app.use(notFoundHandler);

app.use((error, _req, res, _next) => {
  console.error("Erro interno do servidor:", error);
  res.status(500).send({
    data: null,
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Erro interno do servidor",
    },
  });
});

app.listen(env.PORT, () => {
  console.log("Allowed origins: ", env.FRONTEND_URL);
  console.log(`APi rodando na porta ${env.PORT}...`);

  /* InStockProductModel.updateStock([
    {
      expiresAt: "2026-12-01",
      productId: 9,
      total: 12,
      rooms: [{ count: 12, id: 2 }],
    },
  ]).then(console.log); */
});
