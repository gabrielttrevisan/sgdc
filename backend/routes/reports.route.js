import { Router } from "express";
import requiresPermission from "../middlewares/permission.js";
import { validateRequest } from "../middlewares/validator/validator.js";
import CollectionDonationReportController from "../controllers/CollectionDonationReport.controller.js";
import { COLLECTION_DONATION_REPORT_FILTER_RULES } from "../validators/collectionDonationReport.validator.js";

const reportsRouter = Router();

reportsRouter.get(
  "/collections-donations",
  requiresPermission.forResource("product").withAction("list"),
  requiresPermission.forResource("donation").withAction("list"),
  validateRequest.query
    .withRules(COLLECTION_DONATION_REPORT_FILTER_RULES)
    .middleware,
  CollectionDonationReportController.find,
);

export default reportsRouter;
