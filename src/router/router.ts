import { routes } from './routes';

let currentCleanup: (() => void) | void | null = null

const navigate = (path: string) => {
    window.history.pushState({}, path, window.location.origin + path)
    handleLocation()
}

const handleLocation = () => {
    if (currentCleanup) {
        currentCleanup()
        currentCleanup = null
    }

    const path = window.location.pathname
    const app = document.getElementById('app')
    if (app) {
        const route =
            routes[path] ||
            (() => {
                app.innerHTML = '<h1>404 - Not Found</h1>'
            })
        currentCleanup = route()
    }
}

export const initRouter = () => {
    window.onpopstate = handleLocation;

    document.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        const link = target.closest('[data-link]') as HTMLAnchorElement;
        if (link) {
            e.preventDefault();
            navigate(link.getAttribute('href')!);
        }
    });

    handleLocation();
};