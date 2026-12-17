import { APP_ROUTES } from "../routes/app.route";
import { iMenu } from "../types/menu.type";

export const MenuData: iMenu[] = [
    {
        label: "Главная",
        url: APP_ROUTES.HOME(),
    },
    {
        label: "О нас",
        url: APP_ROUTES.ABOUT(),
    },
    {
        label: "Курсы и цены",
        url: APP_ROUTES.COURSES(),
    },
    {
        label: "Запись",
        url: APP_ROUTES.RECORD(),
    },
    {
        label: "Новости",
        url: APP_ROUTES.NEWS(),
    },
    {
        label: "Отзывы",
        url: APP_ROUTES.REVIEWS(),
    },
    {
        label: "Контакты",
        url: APP_ROUTES.CONTACTS(),
    },
];