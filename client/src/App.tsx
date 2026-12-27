import { Route, Router, Switch } from "wouter";
import Home from "./pages/Home";

export default function App() {
  return (
    <Router base={import.meta.env.BASE_URL}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/calculadora" component={Home} />
        <Route path="/tipos-de-racks" component={Home} />
        <Route path="/capacidad-de-carga" component={Home} />
        <Route path="/layouts" component={Home} />
        <Route path="/software-diseno-almacenes" component={Home} />
        <Route component={Home} />
      </Switch>
    </Router>
  );
}
