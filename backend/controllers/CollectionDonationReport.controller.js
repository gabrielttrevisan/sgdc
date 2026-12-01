import APIResponse from "../lib/APIResponse.js";
import CollectionDonationReportModel from "../models/CollectionDonationReport.model.js";

export default class CollectionDonationReportController {
  /**
   * @param {import("express").Request} req
   * @param {import("express").Response} res
   */
  static async find(req, res) {
    const response = APIResponse.from(res);
    const [report, error] = await CollectionDonationReportModel.getReport(
      {
        startAt: req.query.startAt,
        endAt: req.query.endAt,
      },
    );

    if (error) return response.internalError();

    return response.success({
      items: [report],
      totalRecords: 1,
      page: 1,
      totalPages: 1,
      query: undefined,
    });
  }
}
