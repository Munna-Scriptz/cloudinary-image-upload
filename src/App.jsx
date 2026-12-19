import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Home from './pages/Home'
import DefaultLayout from './layout/DefaultLayout'

const App = () => {
  const myRoute = createBrowserRouter(createRoutesFromElements(
    <Route>
      <Route path='/' element={<DefaultLayout />}>
        <Route index element={<Home />}></Route>
      </Route>
    </Route>
  ))
  return (
    <>
      <RouterProvider router={myRoute}></RouterProvider>
    </>
  )
}

export default App