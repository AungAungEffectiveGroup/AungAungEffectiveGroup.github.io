import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Layout } from "./components/site/Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Books from "./pages/Books";
import Contact from "./pages/Contact";
import Payment from "./pages/Payment";
import EducationalProgramme from "./pages/EducationalProgramme";
import Training from "./pages/Training";
import AboutAungMyatKyaw from "./pages/AboutAungMyatKyaw";
import { TeklaLessonPage, TeklaTrainingSeries } from "./pages/TeklaTraining";
import { Tekla2020LessonPage, Tekla2020TrainingSeries } from "./pages/Tekla2020Training";
import ResourceHub from "./pages/ResourceHub";
import { resourcePages } from "./data/resourcePages";
import NotFound from "./pages/NotFound";

function normalizeStaticAlias(path: string) {
  if (path === "/index.html") return "/";
  return path.endsWith(".html") ? path.slice(0, -5) || "/" : path;
}

export default function App() {
  const [location, setLocation] = useLocation();
  const routeLocation = normalizeStaticAlias(location);

  useEffect(() => {
    if (location !== routeLocation) {
      setLocation(`${routeLocation}${window.location.search}${window.location.hash}`, { replace: true });
    }
  }, [location, routeLocation, setLocation]);

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark" switchable>
        <LanguageProvider>
          <Layout>
            <Switch location={routeLocation}>
              <Route path="/" component={Home} />
              <Route path="/projects" component={Projects} />
              <Route path="/books" component={Books} />
              <Route path="/contact" component={Contact} />
              <Route path="/payment" component={Payment} />
              <Route path="/educational-programme" component={EducationalProgramme} />
              <Route path="/training" component={Training} />
              <Route path="/training/tekla-structures-2020-course" component={Tekla2020TrainingSeries} />
              <Route path="/training/tekla-structures-2020-course/:lessonSlug" component={Tekla2020LessonPage} />
              <Route path="/training/tekla-structures-free-knowledge-sharing" component={TeklaTrainingSeries} />
              <Route path="/training/tekla-structures-free-knowledge-sharing/:lessonSlug" component={TeklaLessonPage} />
              <Route path="/about-aung-myat-kyaw" component={AboutAungMyatKyaw} />
              <Route path="/recommended-web-resources">
                <ResourceHub page={resourcePages.web} />
              </Route>
              <Route path="/free-resources">
                <ResourceHub page={resourcePages.free} />
              </Route>
              <Route path="/404" component={NotFound} />
              <Route component={NotFound} />
            </Switch>
          </Layout>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
