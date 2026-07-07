import React from "react";

export default function PrivacyBadge() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="38"
            height="15"
            viewBox="0 0 38 22"
            className="inline-block"
        >
            <rect width="40" height="21" rx="10" fill="#2563eb" />
            <rect width="19" height="19" rx="12" fill="white" />
            <path
                d="M7 10l2 2 4-4"
                stroke="#2563eb"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M26 7l5 6m0-6l-5 6"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
