
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import PetForm from "./pages/PetForm";
import PublicDirectory from "./pages/PublicDirectory";
import AuthGuard from "./context/AuthGuard";
import EditPetForm from "./pages/EditPetForm";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<AuthGuard />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/add-pet" element={<PetForm />} />
            <Route path="/edit-pet/:id" element={<EditPetForm />} /> 
            <Route path="/directory" element={<PublicDirectory />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
