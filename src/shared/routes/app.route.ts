export const APP_ROUTES = {
    root:(path:string = "") => path,
    HOME: () => APP_ROUTES.root("#hero"),
    ABOUT: () => APP_ROUTES.root("#about"),
    COURSES: () => APP_ROUTES.root("#courses"),
    RECORD: () => APP_ROUTES.root("#record"),
    NEWS: () => APP_ROUTES.root("#news"),
    REVIEWS: () => APP_ROUTES.root("#reviews"),
    CONTACTS: () => APP_ROUTES.root("#contacts"),
} as const;