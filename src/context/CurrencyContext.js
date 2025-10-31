import React, { createContext, useContext, useState, useEffect } from "react";

const CurrencyContext = createContext();

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
};

// Exchange rate: 1 USD = 150 JPY (approximately current rate)
// You can update this or fetch from an API if needed
const EXCHANGE_RATES = {
  USD: 1,
  JPY: 150,
};

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState(() => {
    // Try to get saved currency preference from localStorage
    const saved = localStorage.getItem("preferredCurrency");
    return saved && ["USD", "JPY"].includes(saved) ? saved : "USD";
  });

  // Save preference to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("preferredCurrency", currency);
  }, [currency]);

  const convertPrice = (priceInUSD) => {
    const rate = EXCHANGE_RATES[currency];
    return priceInUSD * rate;
  };

  const formatPrice = (priceInUSD) => {
    const convertedPrice = convertPrice(priceInUSD);

    if (currency === "JPY") {
      // JPY typically doesn't show decimals
      return `¥${Math.round(convertedPrice).toLocaleString("ja-JP")}`;
    } else {
      // USD shows 2 decimal places
      return `$${convertedPrice.toFixed(2)}`;
    }
  };

  const getCurrencySymbol = () => {
    return currency === "JPY" ? "¥" : "$";
  };

  const value = {
    currency,
    setCurrency,
    convertPrice,
    formatPrice,
    getCurrencySymbol,
    exchangeRate: EXCHANGE_RATES[currency],
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};
