import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Students from "../pages/Students";
import Fees from "../pages/Fees";
import Marks from "../pages/Marks";

function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/students"
          element={<Students />}
        />

        <Route
          path="/fees"
          element={<Fees />}
        />

        <Route
          path="/marks"
          element={<Marks />}
        />
      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;