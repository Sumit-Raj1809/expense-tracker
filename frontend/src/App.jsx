import { useAuth } from "./context/AuthContext";
import AuthPage from "./components/AuthPage";
import Dashboard from "./Dashboard";

function App() {

    const { user } = useAuth();

    return user
        ? <Dashboard />
        : <AuthPage />;
}

export default App;