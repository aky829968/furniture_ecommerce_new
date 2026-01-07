// admin-panel/src/layouts/dashboard.jsx
import { Routes, Route } from "react-router-dom";
import { Cog6ToothIcon } from "@heroicons/react/24/solid";
import { IconButton } from "@material-tailwind/react";
import {
  Sidenav,
  DashboardNavbar,
  Configurator,
  Footer,
} from "@/widgets/layout";
import { useMaterialTailwindController, setOpenConfigurator } from "@/context";
import { useAuth } from "@/context/AuthContext";
import { getRoutes, hiddenRoutes } from "../routes.jsx";
import Snowfall from "react-snowfall";


export function Dashboard() {
  const [controller, dispatch] = useMaterialTailwindController();
  const { sidenavType } = controller;
  const { user } = useAuth();

  const userRoutes = getRoutes(user);
  const allRoutes = {
    layout: "dashboard",
    pages: [...userRoutes, ...hiddenRoutes],
  };

  return (
    <div className="min-h-screen bg-blue-gray-50/50 relative">
      
      {/* ❄️ Snowfall Effect */}
      {/* <Snowfall
        snowflakeCount={250}
        style={{
          position: "fixed",
          width: "100vw",
          height: "100vh",
          zIndex: 9999,
          pointerEvents: "none",
          color: "white",
        }}
      /> */}

      <Sidenav
        routes={[allRoutes]}
        brandImg={
          sidenavType === "dark"
            ? "/img/logo-ct.png"
            : "/img/logo-ct-dark.png"
        }
      />

      <div className="p-4 xl:ml-80">
        <DashboardNavbar />
        <Configurator />

        <IconButton
          size="lg"
          color="white"
          className="fixed bottom-8 right-8 z-40 rounded-full shadow-blue-gray-900/10"
          ripple={false}
          onClick={() => setOpenConfigurator(dispatch, true)}
        >
          <Cog6ToothIcon className="h-5 w-5" />
        </IconButton>

        <Routes>
          {allRoutes.pages.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Routes>

        <Footer />
      </div>
    </div>
  );
}


Dashboard.displayName = "/src/layout/dashboard.jsx";

export default Dashboard;