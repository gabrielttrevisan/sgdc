import CachedAPIClient from "../lib/client/CachedAPIClient.js";
import { Service } from "./Service.js";

class CollectionDonationReportService extends Service {
  #client = new CachedAPIClient();

  async list({ startAt, endAt } = {}) {
    try {
      return await this.#client.get("reports/collections-donations", {
        startAt,
        endAt,
      });
    } catch {
      return this.internal(
        "Não foi possível carregar o relatório de arrecadações e doações",
      );
    }
  }
}

export default new CollectionDonationReportService();
