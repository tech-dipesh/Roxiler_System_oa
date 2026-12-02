export const oneDecimal = (value: number | null) => (value === null ? null : Math.round(value * 10) / 10)
