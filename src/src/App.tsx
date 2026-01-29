import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Wizard from "./pages/Wizard";
import RecipeView from "./pages/RecipeView";
import SavedRecipes from "./pages/SavedRecipes";
import Troubleshoot from "./pages/Troubleshoot";
import Guide from "./pages/Guide";
import Settings from "./pages/Settings";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wizard" element={<Wizard />} />
          <Route path="/recipe/:id" element={<RecipeView />} />
          <Route path="/saved" element={<SavedRecipes />} />
          <Route path="/troubleshoot" element={<Troubleshoot />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
