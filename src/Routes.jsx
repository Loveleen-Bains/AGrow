import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import HomeDashboard from './pages/home-dashboard';
import CarbonCreditCalculator from './pages/carbon-credit-calculator';
import DisasterManagement from './pages/disaster-management';
import MarketRates from './pages/market-rates';
import DiseaseDetection from './pages/disease-detection';
import FarmingNews from './pages/farming-news';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<HomeDashboard />} />
        <Route path="/home-dashboard" element={<HomeDashboard />} />
        <Route path="/carbon-credit-calculator" element={<CarbonCreditCalculator />} />
        <Route path="/disaster-management" element={<DisasterManagement />} />
        <Route path="/market-rates" element={<MarketRates />} />
        <Route path="/disease-detection" element={<DiseaseDetection />} />
        <Route path="/farming-news" element={<FarmingNews />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
