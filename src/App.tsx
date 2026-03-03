import "./App.scss";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router";
import { Layout } from "./ui/Layout";
import { Movies } from "./ui/Movies";
import { MovieDetails } from "./ui/MovieDetails";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Movies category="popular" />} />
      <Route path="upcoming" element={<Movies category="upcoming" />} />
      <Route path="now-playing" element={<Movies category="now_playing" />} />
      <Route path="top-rated" element={<Movies category="top_rated" />} />

      <Route path="/movie/:id" element={<MovieDetails />} />
    </Route>,
  ),
);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
