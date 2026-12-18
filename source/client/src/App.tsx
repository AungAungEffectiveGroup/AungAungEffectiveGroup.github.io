import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Layout } from "./components/site/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Books from "./pages/Books";
import Contact from "./pages/Contact";
import Payment from "./pages/Payment";
import FreeTutorials from "./pages/FreeTutorials";
import ResourceHub from "./pages/ResourceHub";
import { resourcePages } from "./data/resourcePages";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark" switchable>
        <LanguageProvider>
          <Layout>
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/services" component={Services} />
              <Route path="/projects" component={Projects} />
              <Route path="/books" component={Books} />
              <Route path="/contact" component={Contact} />
              <Route path="/payment" component={Payment} />
              <Route path="/free-tutorials" component={FreeTutorials} />
              <Route path="/free-tutorials/:slug" component={FreeTutorials} />
              <Route path="/free-resources">
                <ResourceHub page={resourcePages.free} />
              </Route>
              <Route path="/recommended-web-resources">
                <ResourceHub page={resourcePages.web} />
              </Route>
              <Route path="/index.html" component={Home} />
              <Route path="/services.html" component={Services} />
              <Route path="/projects.html" component={Projects} />
              <Route path="/books.html" component={Books} />
              <Route path="/contact.html" component={Contact} />
              <Route path="/404" component={NotFound} />
              <Route component={NotFound} />
            </Switch>
          </Layout>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
