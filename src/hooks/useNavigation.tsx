import { useNavigate, useLocation } from 'react-router-dom';
import { PageName, PathName } from '../components/shared/NavigationModel';

export const useNavigation = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const getCurrentPathName = (): string => {
        return location.pathname;
    }

    const getPathFromPageName = (pageName: string): string => {
        if (pageName == PageName.PAGE_NAME_PLAN_OPTIONS) {
            return PathName.PATH_NAME_PLAN_OPTIONS;
        } else if (pageName == PageName.PAGE_NAME_CONTACT) {
            return PathName.PATH_NAME_CONTACT;
        } else if (pageName == PageName.PAGE_NAME_ABOUT) {
            return PathName.PATH_NAME_COACHING_ABOUT;
        } else if (pageName == PageName.PAGE_NAME_COACHING) {
            return PathName.PATH_NAME_COACHING;
        } else if (pageName == PageName.PAGE_NAME_RESUME) {
            return PathName.PATH_NAME_RESUME;
        }
        return PathName.PATH_NAME_HOME;
    }

    const getPageNameFromPath = (path: string): string => {
        if (path === PathName.PATH_NAME_PLAN_OPTIONS) {
            return PageName.PAGE_NAME_PLAN_OPTIONS;
        } else if (path === PathName.PATH_NAME_CONTACT) {
            return PageName.PAGE_NAME_CONTACT;
        } else if (path === PathName.PATH_NAME_COACHING_ABOUT) {
            return PageName.PAGE_NAME_ABOUT;
        } else if (path === PathName.PATH_NAME_COACHING) {
            return PageName.PAGE_NAME_COACHING;
        } else if (path === PathName.PATH_NAME_RESUME) {
            return PageName.PAGE_NAME_RESUME;
        }
        return PageName.PAGE_NAME_HOME;
    }

    const navigateToPage = (pageName: string) => {
        const path = getPathFromPageName(pageName);
        navigate(path);
    }

    const isCurrentPath = (path: string): boolean => {
        return location.pathname === path;
    }

    return {
        getCurrentPathName,
        getPageNameFromPath,
        getPathFromPageName,
        isCurrentPath,
        navigateToPage,
    }
}