import React, { useEffect, useState } from "react";
import PrivacyBadge from "../components/common/privacyBadge";
import "../styles/footer.css";


export default function Footer() {
    const [footerData, setFooterData] = useState({
        columns: [],
    });


    useEffect(() => {
        fetch("/backend/productData/footerConfig.json")
            .then((res) => res.json())
            .then((data) => setFooterData(data))
            .catch((err) => console.error("Footer fetch error:", err));
    }, []);

    if (!footerData) return null;

    return (
        <footer className="footer">
            <div className="footer-wrapper w-full m-auto">
                <div className="footer-columns bg-[#e9e9e9]">
                    <div className="mx-w">
                        <div className="other-columns flex py-8 flex-col px-5 gap-10 md:gap-0 md:px-0 md:flex-row md:justify-around">
                            {footerData.columns.map((col) => (
                                <section key={col.id}>
                                    <h3 className="mb-3 font-medium uppercase text-[#000] text-title">{col.title}</h3>
                                    <ul className="footer-links">
                                        {col.links.map(link => (
                                            <li key={link.href} className="mb-1.5">
                                                <a href={link.href} className="capitalize link hover:underline">{link.label}</a>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="footer-bottom py-6 bg-[#dfdfdf]">
                    <div className="mx-w">
                        <div className="footer-bottom-wrapper flex items-center justify-center">
                            <small className="flex items-center flex-col gap-1.5">
                                <span className="flex items-center">
                                    Copyright © {new Date().getFullYear()} Cictehro Inc. All Rights Reserved {" "}
                                </span>
                                <span className="flex items-center gap-2">
                                    <a href="/accessibility" className="hover:underline">
                                        Accessibility
                                    </a>
                                    <div className="ml-1.5">{" "} | {" "}</div>
                                    <a
                                        href="/privacy-choices"
                                        className="hover:underline flex items-center gap-0"
                                    >
                                        <PrivacyBadge /> Your Privacy Choices
                                    </a>
                                </span>
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
