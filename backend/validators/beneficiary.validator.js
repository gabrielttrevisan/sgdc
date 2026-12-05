import COMMON_RULES_VALIDATION_CALLBACKS from "../middlewares/validator/common.js";

/** @type {import("../middlewares/validator/validator.js").ValidationRule[]} */
export const CREATE_BENEFICIARY_RULES = [
  {
    property: "name",
    validate: (value) => {
      const message = "Nome inválido ou não fornecido";

      if (typeof value !== "string" || value.trim().length === 0)
        return message;

      const trimmed = value.trim();

      if (!trimmed.match(/^([^0-9\d]{2,}\s[^0-9\d]{1,})$/gu)) return message;

      return true;
    },
  },
  {
    property: "gender",
    required: false,
    validate: (value) => {
      if (typeof value === "string" && value.trim().length === 0) return true;

      const message = "Sexo inválido";

      if (typeof value !== "string" || value.trim().length === 0)
        return message;

      const trimmed = value.trim();

      if (!trimmed.match(/^(o|m|f)$/i)) return message;

      return true;
    },
  },
  {
    property: "nationalId",
    required: false,
    validate: (value) => {
      if (typeof value === "string" && value.trim().length === 0) return true;

      return COMMON_RULES_VALIDATION_CALLBACKS.nationalId(value);
    },
  },
  {
    property: "phone",
    required: false,
    validate: (value) => {
      if (typeof value === "string" && value.trim().length === 0) return true;

      return COMMON_RULES_VALIDATION_CALLBACKS.phone(value);
    },
  },
  {
    property: "street",
    required: false,
    validate: (value) => {
      if (typeof value === "string" && value.trim().length === 0) return true;

      if (typeof value !== "string") return "Logradouro não fornecido";

      const trimmed = value.trim();

      if (trimmed.length < 4) return "Logradouro muito curto";
      else if (trimmed.length > 140) return "Logradouro muito longo";

      return true;
    },
  },
  {
    property: "number",
    required: false,
    validate: (value) => {
      if (typeof value === "string" && value.trim().length === 0) return true;

      if (typeof value !== "string") return "Número não fornecido";

      const trimmed = value.trim();

      if (!trimmed.length) return "Número inválido";

      return true;
    },
  },
  {
    property: "complement",
    required: false,
  },
  {
    property: "neighborhood",
    required: false,
    validate: (value) => {
      if (typeof value === "string" && value.trim().length === 0) return true;

      const message = "Bairro inválido ou não fornecido";

      if (typeof value !== "string") return message;

      return true;
    },
  },
  {
    property: "city",
    required: false,
    validate: (value) => {
      if (typeof value === "string" && value.trim().length === 0) return true;

      return COMMON_RULES_VALIDATION_CALLBACKS.numericId(value);
    },
    validatorErrorMessage: "Cidade inválido ou não fornecido",
  },
];

/** @type {import("../middlewares/validator/validator.js").ValidationRule[]} */
export const EDIT_BENEFICIARY_BODY_RULES = CREATE_BENEFICIARY_RULES.map(
  (rule) => ({ ...rule, required: false }),
);

/** @type {import("../middlewares/validator/validator.js").ValidationRule[]} */
export const FILTER_BENEFICIARIES_RULES = [
  {
    property: "sortKey",
    required: false,
    validate: (value, target) => {
      if (!value || typeof value !== "string" || value.trim().length === 0)
        return "Chave de ordenação inválida";

      const sortType = target.sortType;

      const sortKey = value;

      if (!["name", "request"].includes(sortKey))
        return "Chave de ordenação inválida";

      if (sortKey === "name") {
        if (
          !sortType ||
          typeof sortType !== "string" ||
          sortType.trim().length === 0
        )
          return "Tipo de ordenação não informado";

        if (!["asc", "desc"].includes(sortType))
          return "Tipo de ordenação incompatível com chave de ordenação";
      }

      return true;
    },
  },
];
