export function getCurrentDateRange() {
  const today = new Date();
  const startAt = new Date(today.getFullYear(), today.getMonth(), 1);
  const endAt = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  return {
    startAt: toDateInputValue(startAt),
    endAt: toDateInputValue(endAt),
  };
}

export function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function getDateRange(state) {
  if (
    isValidDate(state?.startAt) &&
    isValidDate(state?.endAt) &&
    state.startAt <= state.endAt
  )
    return { startAt: state.startAt, endAt: state.endAt };

  return getCurrentDateRange();
}

export function formatDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR").format(
    new Date(year, month - 1, day),
  );
}

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
