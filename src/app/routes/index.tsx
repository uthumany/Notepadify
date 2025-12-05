import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '../layout/AppShell';
import { SpatialCanvas3D } from '../../features/spatial/components/SpatialCanvas3D';
import { Dashboard } from '../../features/notes/components/Dashboard';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <AppShell />,
        children: [
            {
                index: true,
                element: <Dashboard />,
            },
            {
                path: 'board',
                element: <SpatialCanvas3D />,
            },
            {
                path: 'note/:id',
                element: <div>Note Editor</div>,
            },
            {
                path: 'collab/:boardId',
                element: <div>Collaboration Board</div>,
            },
            {
                path: 'settings',
                element: <div>Settings</div>,
            },
            {
                path: 'themes',
                element: <div>Theme Builder</div>,
            },
        ],
    },
    {
        path: '/auth',
        element: <div>Auth Page</div>,
    },
]);
