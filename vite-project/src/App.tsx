 import { createBrowserRouter, RouterProvider } from "react-router"
import { Register } from "./pages/Register"
import { Home } from "./pages/Home"
import Error from "./pages/Error"
import "./App.css"

import { About } from "./pages/About"
import Dashboard from "./pages/Dashboard"
import { Orders } from "./components/dashboard/Order"
import { UserProfile } from "./components/dashboard/userProfile"
import { Contact } from "./pages/contact"
import { MyPayments } from "./components/dashboard/myPayments"
import { LogIn } from "lucide-react"

function App() {

  const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement:<Error/>,
  },
  {
    path: 'register',
    element: <Register />,
    errorElement:<Error/>,
  },
  {
    path: 'about',
    element: <About />,
    errorElement:<Error/>,
  },
  {
    path: 'login',
    element: <LogIn/>,
    errorElement:<Error/>,
  },
  {
    path: 'contact',
    element: <Contact />,
    errorElement:<Error/>,
  },
  {
    path: 'dashboard',
    element: <Dashboard />,
    errorElement:<Error/>,
    children: [
      {
        path: "me",
        element: <UserProfile />,
      },
      {
        path: "orders",
        element: <Orders />,
      },
      {
        path: "payments",
        element: <MyPayments />,
      },
      
    ]    
  },

])

  return (
    <RouterProvider router={router}/>
  )
}

export default App