import { createBrowserRouter } from "react-router";
import App from "./App";
import { GetAlboms } from "./loaders/LibraryLoader";
import Albom from "./components/Albom";
import { GetPictures } from "./loaders/AlbomLoader";

const router = createBrowserRouter([
    {
        path: "",
        element: <App/>,
        loader: GetAlboms
    },
    {
        path: "alboms/:id",
        element: <Albom/>,
        loader: GetPictures
    }
]);
export default router;
