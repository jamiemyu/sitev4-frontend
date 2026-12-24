import { BookUser, LucideIcon, CalendarPlus, Medal, NotebookPen, ScrollText } from 'lucide-react';

enum PageName {
    PAGE_NAME_ABOUT = "About",
    PAGE_NAME_COACHING = "Coaching",
    PAGE_NAME_CONTACT = "Contact",
    PAGE_NAME_HOME = "",
    PAGE_NAME_PLAN_OPTIONS = "Plan Options",
    PAGE_NAME_RESUME = "Resume",
    PAGE_NAME_TESTIMONIALS = "Testimonials",
}

enum PathName {
    PATH_NAME_COACHING = "/coaching",
    PATH_NAME_COACHING_ABOUT = "/coaching/about",
    PATH_NAME_CONTACT = "/coaching/contact",
    PATH_NAME_HOME = "/",
    PATH_NAME_PLAN_OPTIONS = "/coaching/plans",
    PATH_NAME_RESUME = "/resume",
    PATH_NAME_TESTIMONIALS = "/coaching/testimonials",
}

export interface MenuItem {
    name: string;
    pageName: PageName;
    icon: LucideIcon;
    color: string;
}

const CoachingMenuItems: MenuItem[] = [
    {
        name: 'About',
        pageName: PageName.PAGE_NAME_ABOUT,
        icon: BookUser,
        color: 'text-burnt-orange',
    },
    {
        name: 'Plan Options',
        pageName: PageName.PAGE_NAME_PLAN_OPTIONS,
        icon: NotebookPen,
        color: 'text-green',
    },
    // TODO: Re-add Testimonials to the menu once real data is in place.
    // { name: 'Testimonials', pageName: PageName.PAGE_NAME_TESTIMONIALS, icon: Medal, color: 'text-burnt-orange' },
    {
        name: 'Contact',
        pageName: PageName.PAGE_NAME_CONTACT,
        icon: CalendarPlus,
        color: 'text-blue'
    },
];

const MainMenuItems: MenuItem[] = [
    {
        name: 'Jamie Yu',
        pageName: PageName.PAGE_NAME_HOME,
        icon: BookUser,
        color: 'text-burnt-orange',
    },
    {
        name: 'Resume',
        pageName: PageName.PAGE_NAME_RESUME,
        icon: ScrollText,
        color: 'text-green'
    },
    {
        name: 'Coaching',
        pageName: PageName.PAGE_NAME_COACHING,
        icon: Medal,
        color: 'text-blue'
    },
    // TODO - Implement contact form.
];

const COACHING_PREFIX = "/coaching";

export {
    COACHING_PREFIX,
    CoachingMenuItems,
    MainMenuItems,
    PageName,
    PathName,
}
