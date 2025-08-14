import { lazy } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"

const Home = lazy(() => import("./pages/Home"));
const Posts = lazy(() => import("./pages/Posts"));

const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/posts" element={<Posts />} />
                <Route path="/search" element={<Home />} />
            </Routes>
        </BrowserRouter>
    );
};

export default Router;