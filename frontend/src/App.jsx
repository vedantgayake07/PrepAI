import {RouterProvider} from "react-router"
import { router } from "./app.routes.jsx"
import { AuthProvider } from "./features/auth/auth.context.jsx"
import { InterviewContextProvider } from "./features/interview/interview.context.jsx"

const App = ()=>
{
  return <>
  <AuthProvider>
  <InterviewContextProvider>
    <RouterProvider router={router}></RouterProvider>
  </InterviewContextProvider>
  </AuthProvider>
  
  </>
}

export default App