import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Products } from './pages/products/Products';
import { ProductDetail } from './pages/products/ProductDetail';
import { Ingredients } from './pages/ingredients/Ingredients';
import { IngredientDetail } from './pages/ingredients/IngredientDetail';
import { Manufacturing } from './pages/b2b/Manufacturing';
import { PrivateLabel } from './pages/b2b/PrivateLabel';
import { B2B } from './pages/b2b/B2B';
import { FarmToFormula } from './pages/FarmToFormula';
import { Quality } from './pages/Quality';
import { Journal } from './pages/journal/Journal';
import { ArticleDetail } from './pages/journal/ArticleDetail';
import { Contact } from './pages/Contact';
import { AyurvedaVsNutraceutical } from './pages/AyurvedaVsNutraceutical';
import { Sustainability } from './pages/Sustainability';
import { Legal } from './pages/Legal';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/ingredients" element={<Ingredients />} />
          <Route path="/ingredients/:slug" element={<IngredientDetail />} />
          <Route path="/manufacturing" element={<Manufacturing />} />
          <Route path="/private-label" element={<PrivateLabel />} />
          <Route path="/b2b" element={<B2B />} />
          <Route path="/farm-to-formula" element={<FarmToFormula />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<ArticleDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/ayurveda-vs-nutraceutical" element={<AyurvedaVsNutraceutical />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/legal/:slug" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>);

}