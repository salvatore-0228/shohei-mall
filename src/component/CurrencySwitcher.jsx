import React, { useState } from "react";
import { useCurrency } from "../context/CurrencyContext";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

const CurrencySwitcher = () => {
  const { currency, setCurrency } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);

  const currencies = [
    { code: "USD", symbol: "$", label: "USD ($)" },
    { code: "JPY", symbol: "¥", label: "JPY (¥)" },
  ];

  const currentCurrency = currencies.find((c) => c.code === currency);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 rounded-md bg-orange-600 px-3 py-2 text-sm font-medium text-white hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-orange-700 transition-colors"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="font-semibold">{currentCurrency.symbol}</span>
        <span className="hidden sm:inline">{currentCurrency.code}</span>
        <ChevronDownIcon
          className={`h-4 w-4 transition-transform ${
            isOpen ? "transform rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-[5]"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute right-0 z-[6] mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
            <div className="py-1" role="menu">
              {currencies.map((curr) => (
                <button
                  key={curr.code}
                  onClick={() => {
                    setCurrency(curr.code);
                    setIsOpen(false);
                  }}
                  className={`${
                    currency === curr.code
                      ? "bg-orange-50 text-orange-600"
                      : "text-gray-700 hover:bg-gray-50"
                  } flex items-center gap-2 w-full px-4 py-2 text-sm font-medium transition-colors`}
                  role="menuitem"
                >
                  <span className="font-semibold">{curr.symbol}</span>
                  <span>{curr.label}</span>
                  {currency === curr.code && (
                    <span className="ml-auto text-orange-600">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CurrencySwitcher;
