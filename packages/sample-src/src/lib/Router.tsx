import {
  createRouter,
  createRoute,
  createRootRoute,
  Link,
  Outlet,
} from '@tanstack/react-router'
import { Home } from './components/Home';
import { About } from './components/About';

const rootRoute = createRootRoute({
  component: () => (
    <div>
      <nav className='p-5'>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
      <hr />
      
      <div style={{ padding: '1rem' }}>
        <Outlet />
      </div>
    </div>
  ),
})


const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
})

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: About,
})

const routeTree = rootRoute.addChildren([indexRoute, aboutRoute])
export const router = createRouter({ routeTree })
