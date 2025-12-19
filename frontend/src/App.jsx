import { Route, Routes } from "react-router-dom";
import Login from "./components/login";
import Student from "./components/student";
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/student" element={<Student />} />
      </Routes>
    </>
  );
};

export default App;
