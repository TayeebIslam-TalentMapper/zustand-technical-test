

import App from './App';
import EmployeeList from './components/EmployeeList';
import SkillSearch from './components/SkillSearch';
import Readiness from './components/Readiness';
import EmployeeCacheTest from './components/EmployeeCacheTest';
import EmployeeDetail from './components/EmployeeDetail';
import { createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
const rootRoute = createRootRoute({
  component: App,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: EmployeeList,
});

const skillsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'skills',
  component: SkillSearch,
});

const readinessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'readiness',
  component: Readiness,
});

const cacheTestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'cachetest',
  component: EmployeeCacheTest,
});

const employeeDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'employee/:employeeId',
  component: EmployeeDetail,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  skillsRoute,
  readinessRoute,
  cacheTestRoute,
  employeeDetailRoute,
]);

const router = createRouter({
  routeTree,
});

export default router;
