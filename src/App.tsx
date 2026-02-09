import { AppProvider } from "./Context/AppContext";
import Layout from "./Components/Layout";

function App() {
  return (
    <AppProvider>
      <Layout />
    </AppProvider>
  );
}

export default App;
