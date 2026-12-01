function isDateOnly(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** @type {import("../middlewares/validator/validator.js").ValidationRule[]} */
export const COLLECTION_DONATION_REPORT_FILTER_RULES = [
  {
    property: "startAt",
    validate: (value) =>
      isDateOnly(value) ? true : "Informe uma data inicial válida",
  },
  {
    property: "endAt",
    validate: (value, target) => {
      if (!isDateOnly(value)) return "Informe uma data final válida";
      if (!isDateOnly(target.startAt))
        return "Informe uma data inicial válida";
      return value >= target.startAt
        ? true
        : "A data final deve ser igual ou posterior à data inicial";
    },
  },
];
