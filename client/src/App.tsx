import { Route, Router, Switch } from "wouter";
import Home from "./pages/Home";

export default function App() {
  const routerBase = import.meta.env.BASE_URL.replace(/\/+$/, "") || "/";
  return (
    <Router base={routerBase}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/calculadora" component={Home} />
        <Route path="/proyecto-apr" component={Home} />
        <Route path="/implantacion-apr" component={Home} />
        <Route path="/catalogo" component={Home} />
        <Route path="/tipos-de-racks" component={Home} />
        <Route path="/capacidad-de-carga" component={Home} />
        <Route path="/layouts" component={Home} />
        <Route path="/software-diseno-almacenes" component={Home} />
        <Route component={Home} />
      </Switch>
    </Router>
  );
}
