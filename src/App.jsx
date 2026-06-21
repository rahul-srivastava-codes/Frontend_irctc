import Routepath from "./Router/Routepath"
import Login from "./Component/Login"
import Signup from "./Component/Signup"
import Navbar from "./Component/Navbar"
function App() {
  return (
    <div className="w-[100vw] h-[100vh]">
      <Navbar></Navbar>    
      <Routepath/>
    </div>
  )
}

export default App
