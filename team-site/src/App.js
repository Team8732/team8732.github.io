import React, { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import { PageLoader } from "./components/TFLoader";
import Home from "./pages/Home";
import { watchTabVisibility } from "./lib/motion";
import { albumBySlug } from "./data/media";
import { seasonByYear } from "./data/seasons";

const About = lazy(() => import("./pages/About"));
const Team = lazy(() => import("./pages/Team"));
const Media = lazy(() => import("./pages/Media"));
const Album = lazy(() => import("./pages/Album"));
const Resources = lazy(() => import("./pages/Resources"));
const Robots = lazy(() => import("./pages/Robots"));
const Season = lazy(() => import("./pages/Season"));
const Sponsors = lazy(() => import("./pages/Sponsors"));
const Join = lazy(() => import("./pages/Join"));
const NotFound = lazy(() => import("./pages/NotFound"));

// addresses from the old site still land somewhere sensible
const moved = {
  "/story": "/about",
  "/program": "/about",
  "/impact": "/about",
  "/about/team": "/team",
  "/about/mentors": "/team",
  "/about/first": "/about",
  "/support": "/sponsors",
  "/contact": "/join",
  "/materials": "/resources",
  "/photos": "/media",
};

const SITE = "Trinity Force 8732";
const titles = {
  "/": "Trinity Force | FRC 8732",
  "/about": "About",
  "/team": "Team",
  "/robots": "Robots",
  "/media": "Media",
  "/resources": "Resources",
  "/sponsors": "Sponsors",
  "/join": "Join",
};

// the browser tab, history and shared links name the page you are on
function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const [, section, item] = pathname.split("/");
    const season = section === "robots" && item && seasonByYear(item);
    const album = section === "media" && item && albumBySlug(item);
    let page = titles[pathname.replace(/\/$/, "") || "/"];
    if (season) page = `${season.name ? `${season.name}, ` : ""}${season.year} ${season.game}`;
    if (album) page = `${album.title} ${album.year}`;
    if (pathname === "/") document.title = titles["/"];
    else document.title = `${page || "Page not found"} | ${SITE}`;
  }, [pathname]);

  return null;
}

// every page starts at the top
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // the page is lazy-loaded, so its sections may land a moment after the route changes
    let tries = 0;
    let timer;
    const jump = () => {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
      else if (tries++ < 20) timer = window.setTimeout(jump, 50);
    };
    jump();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function App() {
  useEffect(() => watchTabVisibility(), []);

  return (
    <>
      <Router>
        <ScrollToTop />
        <PageTitle />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Intro />
        <Navbar />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/media" element={<Media />} />
            <Route path="/media/:slug" element={<Album />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/robots" element={<Robots />} />
            <Route path="/robots/:year" element={<Season />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/join" element={<Join />} />
            {Object.entries(moved).map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Router>
    </>
  );
}

export default App;
