export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
  rateAgainstINR: number; // 1 INR = X target currency
  inrPerUnit: number; // 1 target currency = X INR
  flag: string;
}

export const SUPPORTED_CURRENCIES: Record<string, CurrencyInfo> = {
  INR: {
    code: 'INR',
    name: 'Indian Rupee',
    symbol: '₹',
    rateAgainstINR: 1.0,
    inrPerUnit: 1.0,
    flag: '🇮🇳'
  },
  USD: {
    code: 'USD',
    name: 'US Dollar',
    symbol: '$',
    rateAgainstINR: 0.0115,
    inrPerUnit: 86.95,
    flag: '🇺🇸'
  },
  EUR: {
    code: 'EUR',
    name: 'Euro',
    symbol: '€',
    rateAgainstINR: 0.0107,
    inrPerUnit: 93.45,
    flag: '🇪🇺'
  },
  GBP: {
    code: 'GBP',
    name: 'British Pound',
    symbol: '£',
    rateAgainstINR: 0.00907,
    inrPerUnit: 110.25,
    flag: '🇬🇧'
  },
  AED: {
    code: 'AED',
    name: 'UAE Dirham',
    symbol: 'AED ',
    rateAgainstINR: 0.0423,
    inrPerUnit: 23.64,
    flag: '🇦🇪'
  },
  SGD: {
    code: 'SGD',
    name: 'Singapore Dollar',
    symbol: 'S$',
    rateAgainstINR: 0.0152,
    inrPerUnit: 65.78,
    flag: '🇸🇬'
  },
  AUD: {
    code: 'AUD',
    name: 'Australian Dollar',
    symbol: 'A$',
    rateAgainstINR: 0.0178,
    inrPerUnit: 56.17,
    flag: '🇦🇺'
  },
  JPY: {
    code: 'JPY',
    name: 'Japanese Yen',
    symbol: '¥',
    rateAgainstINR: 1.724,
    inrPerUnit: 0.58,
    flag: '🇯🇵'
  },
  CAD: {
    code: 'CAD',
    name: 'Canadian Dollar',
    symbol: 'C$',
    rateAgainstINR: 0.0160,
    inrPerUnit: 62.50,
    flag: '🇨🇦'
  }
};

/**
 * Converts an amount from source currency to target currency.
 */
export function convertCurrency(
  amount: number,
  fromCurrencyCode: string = 'INR',
  toCurrencyCode: string = 'USD'
): number {
  if (isNaN(amount) || amount === 0) return 0;
  if (fromCurrencyCode === toCurrencyCode) return amount;

  const fromInfo = SUPPORTED_CURRENCIES[fromCurrencyCode] || SUPPORTED_CURRENCIES.INR;
  const toInfo = SUPPORTED_CURRENCIES[toCurrencyCode] || SUPPORTED_CURRENCIES.USD;

  // Convert from source to INR, then to target
  const amountInINR = fromInfo.code === 'INR' ? amount : amount * fromInfo.inrPerUnit;
  const targetAmount = toInfo.code === 'INR' ? amountInINR : amountInINR * toInfo.rateAgainstINR;

  return targetAmount;
}

/**
 * Formats a currency amount with symbol and clean decimals.
 */
export function formatCurrency(
  amount: number,
  currencyCode: string = 'INR',
  includeDecimals?: boolean
): string {
  const info = SUPPORTED_CURRENCIES[currencyCode] || SUPPORTED_CURRENCIES.INR;
  const shouldDecimals = includeDecimals ?? (info.code !== 'INR' && info.code !== 'JPY');
  
  const formattedNumber = amount.toLocaleString(undefined, {
    minimumFractionDigits: shouldDecimals ? 2 : 0,
    maximumFractionDigits: shouldDecimals ? 2 : 0
  });

  return `${info.symbol}${formattedNumber}`;
}

/**
 * Extracts a numeric INR value from descriptive entry fee or price strings.
 * e.g., "₹300 per person" -> 300, "Free" -> 0, "₹50 - ₹150" -> 100
 */
export function parsePriceInINR(priceString: string): number {
  if (!priceString) return 0;
  const lower = priceString.toLowerCase();
  if (lower.includes('free') || lower.includes('nil') || lower.includes('no fee')) {
    return 0;
  }

  // Look for ₹ or digits
  const numbers = priceString.match(/\d+([,.]\d+)?/g);
  if (!numbers || numbers.length === 0) return 0;

  const parsed = numbers.map(n => parseFloat(n.replace(/,/g, '')));
  if (parsed.length === 1) return parsed[0];
  
  // Return average if a range was found (e.g. 50 to 150 -> 100)
  const sum = parsed.reduce((a, b) => a + b, 0);
  return Math.round(sum / parsed.length);
}

/**
 * Simulates a small real-time currency market fluctuation for realism.
 */
export function getSimulatedFluctuatedRates(): Record<string, CurrencyInfo> {
  const result: Record<string, CurrencyInfo> = {};
  
  Object.keys(SUPPORTED_CURRENCIES).forEach(code => {
    const orig = SUPPORTED_CURRENCIES[code];
    if (code === 'INR') {
      result[code] = { ...orig };
      return;
    }
    
    // Tiny jitter between -0.3% and +0.3%
    const jitter = (Math.random() - 0.5) * 0.006;
    const newInrPerUnit = +(orig.inrPerUnit * (1 + jitter)).toFixed(2);
    const newRate = +(1 / newInrPerUnit).toFixed(6);

    result[code] = {
      ...orig,
      inrPerUnit: newInrPerUnit,
      rateAgainstINR: newRate
    };
  });

  return result;
}
