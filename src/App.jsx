import { BrowserRouter, Route, Routes } from "react-router-dom"
import Contacts from "./pages/Contacts"
import Main from "./pages/Main"
import NotFound from "./pages/NotFound"

function App() {

  return (
    <BrowserRouter>
      <Routes>
         
        <Route path="/" element={<Main />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
