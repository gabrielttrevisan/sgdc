import sql from "./core/sql.js";

export default class CollectionDonationReportModel {
  /**
   * @param {{startAt: string, endAt: string}} period
   * @returns {Promise<[object|null, Error|null]>}
   */
  static async getReport({ startAt, endAt }) {
    try {
      const startDateTime = `${startAt} 00:00:00`;
      const endDateTime = `${endAt} 00:00:00`;
      const rows = await sql.query`
        SELECT
          (
            SELECT COUNT(*)
            FROM COLLECTIONS C
            WHERE C.CREATED_AT >= ${startDateTime}
              AND C.CREATED_AT < DATE_ADD(${endDateTime}, INTERVAL 1 DAY)
          ) AS COLLECTIONS_COUNT,
          (
            SELECT COALESCE(SUM(CI.\`COUNT\`), 0)
            FROM COLLECTIONS C
              INNER JOIN COLLECTED_ITEMS CI ON CI.COLLECTION_ID = C.ID
            WHERE C.CREATED_AT >= ${startDateTime}
              AND C.CREATED_AT < DATE_ADD(${endDateTime}, INTERVAL 1 DAY)
          ) AS COLLECTED_QUANTITY,
          (
            SELECT COUNT(*)
            FROM DONATIONS D
            WHERE D.CREATED_AT >= ${startDateTime}
              AND D.CREATED_AT < DATE_ADD(${endDateTime}, INTERVAL 1 DAY)
              AND D.CANCELLED_AT IS NULL
          ) AS DONATIONS_COUNT,
          (
            SELECT COALESCE(SUM(DI.QUANTITY), 0)
            FROM DONATIONS D
              INNER JOIN DONATION_ITEMS DI ON DI.DONATION_ID = D.ID
            WHERE D.CREATED_AT >= ${startDateTime}
              AND D.CREATED_AT < DATE_ADD(${endDateTime}, INTERVAL 1 DAY)
              AND D.CANCELLED_AT IS NULL
          ) AS DONATED_QUANTITY`.run();

      const row = rows[0];
      const collectedQuantity = Number(row.COLLECTED_QUANTITY);
      const donatedQuantity = Number(row.DONATED_QUANTITY);

      return [
        {
          startAt,
          endAt,
          collectionsCount: Number(row.COLLECTIONS_COUNT),
          donationsCount: Number(row.DONATIONS_COUNT),
          collectedQuantity,
          donatedQuantity,
          donatedPercentage:
            collectedQuantity === 0
              ? 0
              : (donatedQuantity / collectedQuantity) * 100,
        },
        null,
      ];
    } catch (error) {
      console.error(error);
      return [null, error];
    }
  }
}
