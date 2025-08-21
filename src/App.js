import { RouterProvider } from "react-router-dom";
import "./App.less";
import router from "./routes"; // Import your routes file

function App() {
  return (
    <div className="App">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
