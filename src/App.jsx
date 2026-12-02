import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './layout/AppShell';
import { SCREENS } from './screens';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/resumen" replace />} />
        {SCREENS.map(({ id, path, Component }) => <Route key={id} path={path} element={<Component />} />)}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
