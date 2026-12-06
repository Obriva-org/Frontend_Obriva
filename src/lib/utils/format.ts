/** "923000000" → "+244 923 000 000". Outros formatos ficam como vieram. */
export function formatPhone(digits: string): string {
  return /^\d{9}$/.test(digits) ? `+244 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}` : digits;
}
