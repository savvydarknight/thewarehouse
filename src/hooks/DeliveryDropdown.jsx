import { useState, useEffect, useRef } from "react";
import { MapPin, LogIn, ChevronDown } from "lucide-react";

import { BodyScrollLock, useOverlay } from "../index";

export default function DeliveryDropdown() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Lock body scroll when dropdown is open
  BodyScrollLock(open);
  useOverlay(open);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  // Handle ESC key close
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    if (open) {
      document.addEventListener("keydown", handleEsc);
    } else {
      document.removeEventListener("keydown", handleEsc);
    }

    return () => document.removeEventListener("keydown", handleEsc);
  }, [open]);

  // Dropdown z-index
  useEffect(() => {
    if (dropdownRef.current) {
      if (open) {
        dropdownRef.current.style.zIndex = "50";
      } else {
        dropdownRef.current.style.zIndex = "";
      }
    }
  }, [open]);

  return (
    <div ref={dropdownRef} className="relative inline-block text-left w-full">
      {/* Trigger */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 px-4 py-2 bg-blue-600 text-white rounded-md transition-all duration-300"
      >
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-white" />
          <span className="font-medium text-white">
            Deliver to Nairobi, Kenya
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-white transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      <div
        className={`absolute top-full left-0 w-full bg-white rounded-b-md shadow-xl border border-gray-100 transition-all duration-300 origin-top transform ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="p-4 py-5">
          <p className="text-sm font-semibold text-gray-800 mb-3">
            Delivery address currently set to:
          </p>

          <div className="flex items-start gap-2 mb-2 px-2 py-2 rounded-lg bg-gray-100 hover:bg-gray-150 transition-colors">
            <MapPin className="w-5 h-5 text-blue-500 mt-0.5" />
            <div>
              <p className="text-base font-medium text-gray-900">
                Nairobi, Kenya
              </p>
              <p className="text-xs text-gray-700">
                Lamborghini Aventador SVJ 63 Roadster
              </p>
            </div>
          </div>

          <div className="h-px bg-gray-100 my-3 mt-0" />

          <p className="text-sm text-gray-700 mb-6">Not here?</p>

          <button className="flex items-center gap-3 w-full px-3 py-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-all">
            <div>
              <LogIn className="w-5 h-5 text-gray-800" />
            </div>
            <div className="text-left">
              <div className="text-blue-600 text-base font-medium">
                Sign in to see or add an address.
              </div>
              <div className="text-gray-700 text-sm group-hover:underline">
                Sign in securely
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
