import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import ShimmerPlaceholder from "../src/hooks/ShimmerPlaceholder";
import SearchBar from "../src/hooks/searchBox/SearchBar";
import DeliveryDropdown from "../src/hooks/DeliveryDropdown";
import BodyScrollLock from "../src/hooks/BodyScrollLock";
import CictehroLogo from "../src/hooks/CictehroLogo";
import { useHeaderHeight } from "../src/hooks/header/calcHeaderHeight";
import { useOverlay } from "../src/hooks/overlay/useOverlay";
import formatProductLinkAdvanced from "../src/uninests/formats/formatProductLink"
import formatPrice from "../src/uninests/formats/formatPrice"
import { getStockInfo } from "../src/uninests/formats/formatStock"

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
export { ShimmerPlaceholder };
export { SearchBar };
export { DeliveryDropdown };
export { BodyScrollLock };
export { CictehroLogo };
export { useHeaderHeight };
export { useOverlay };
export { formatProductLinkAdvanced };
export { formatPrice };
export { getStockInfo };