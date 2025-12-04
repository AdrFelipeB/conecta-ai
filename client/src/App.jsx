import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { RecoilRoot } from "recoil";
import { Navbar, PrivateRoute } from "./components"; // Removi Footer daqui se ele estiver em pages, ajuste conforme sua estrutura
import Footer from "./pages/Footer/Footer"; // Importando Footer da pasta pages conforme vimos antes
import {
  Home,
  Gig,
  Gigs,
  MyGigs,
  Add,
  Login,
  Register,
  NotFound,
} from "./pages";
import "./App.scss";

// MENTOR FIX: Rotas limpas para o ConectaAí
const paths = [
  { path: "/", element: <Home /> },
  { path: "/gigs", element: <Gigs /> },
  { path: "/gigs/:_id", element: <Gig /> }, // Corrigido para plural
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  {
    path: "/organize",
    element: (
      <PrivateRoute>
        <Add />
      </PrivateRoute>
    ),
  },
  {
    path: "/my-gigs",
    element: (
      <PrivateRoute>
        <MyGigs />
      </PrivateRoute>
    ),
  },
  // Rotas de Chat e Pedidos removidas!
  { path: "*", element: <NotFound /> },
];

function App() {
  const queryClient = new QueryClient();
  const Layout = () => {
    return (
      <QueryClientProvider client={queryClient}>
        <Navbar />
        <Outlet />
        <Footer />
      </QueryClientProvider>
    );
  };
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: paths.map(({ path, element }) => ({ path, element })),
    },
  ]);

  return (
    <div className="App">
      <RecoilRoot>
        <RouterProvider router={router} />
        <Toaster />
      </RecoilRoot>
    </div>
  );
}

export default App;