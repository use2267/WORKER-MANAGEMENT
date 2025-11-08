import React from 'react';

type IconStyleProps = {
    solid?: boolean;
    duotone?: boolean;
    sharp?: boolean;
    lineal?: boolean;
    bold?: boolean;
    light?: boolean;
    soft?: boolean;
    neon?: boolean;
    mono?: boolean;
};

const Icon: React.FC<React.SVGProps<SVGSVGElement> & { solid?: boolean }> = ({ solid = false, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24"
    fill={solid ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  />
);

const DuotoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = ({ children, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="currentColor" {...props}>
        {children}
    </svg>
);

const getStyleProps = (styles: IconStyleProps, props: React.SVGProps<SVGSVGElement>) => {
    const styleProps: any = { ...props };
    if (styles.neon) styleProps.className = `${props.className || ''} icon-neon`.trim();
    if (styles.soft) {
        styleProps.strokeLinecap = 'round';
        styleProps.strokeLinejoin = 'round';
    }
    if (styles.bold) styleProps.strokeWidth = 3;
    if (styles.light) styleProps.strokeWidth = 1;
    return styleProps;
};

export const DashboardIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M3 3h8v8H3zM13 3h8v8h-8zM13 13h8v8h-8zM3 13h8v8H3z"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M14 14h7v7h-7zM3 14h7v7H3z"></path><path d="M3 3h7v7H3zM14 3h7v7h-7z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"></path></Icon>);
    return (<Icon {...styleProps}><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></Icon>);
}

export const UsersIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></Icon>);
    if (sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><polygon points="9 11 12 3 6 3"></polygon><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M15 3.13a4 4 0 0 1 0 7.75"></path></Icon>);
    if (duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={mono ? "1" : "0.3"} d="M16 3.13a4 4 0 0 0 0 7.75V15H9v-2a4 4 0 0 0-4-4H1v2a2 2 0 0 0 2 2h2v2H1v2h14v-2h3a4 4 0 0 0 4-4v-2a4 4 0 0 0-3-3.87z"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path></DuotoneIcon>
    );
    if (solid) return (<Icon solid {...styleProps}><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></Icon>);
};

export const ReportsIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M14 2H6v20h12V8l-6-6z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M14 8v12h6V8z"></path><path d="M20 8h-6V2H6v18h14V8zm-2 12h-4v-2h4v2zm0-4h-4v-2h4v2zm-4-4H8v-2h4v2z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></Icon>);
};

export const SettingsIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" strokeLinecap="square" {...styleProps}><path d="M12 8l-2 6h4l-2-6z m-4.1-3.1L6.1 3.1 3.1 6.1l1.8 1.8M19.9 4.9l1.8-1.8-3-3-1.8 1.8M20.9 19.1l-1.8 1.8 3 3 1.8-1.8M4.9 19.1l-1.8 1.8 3 3 1.8-1.8M21 11h-3v2h3v-2zM6 11H3v2h3v-2zM12 21v-3h-2v3h2zM12 6V3h-2v3h2z"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"></path><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1zM12 8.4c-1.98 0-3.6 1.62-3.6 3.6s1.62 3.6 3.6 3.6 3.6-1.62 3.6-3.6-1.62-3.6-3.6-3.6z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.33-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.44.17-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.34 6.81c-.11.2-.06.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.04.24.24.41.48.41h3.84c.24 0 .44-.17-.48.41l.36 2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6-3.6z"></path></Icon>);
    return (<Icon {...styleProps}><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></Icon>);
};

export const MoonIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M12.79 3A7 7 0 0 0 11.21 3 9 9 0 1 0 21 12.79A7 7 0 0 0 12.79 3z"></path><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></DuotoneIcon>
    );
    return (<Icon {...styleProps}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></Icon>);
}

export const SunIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" strokeLinecap="square" {...styleProps}><path d="M12 6L14 10 18 12 14 14 12 18 10 14 6 12 10 10zM12 1v3M12 20v3M3.5 3.5l2.1 2.1M18.4 18.4l2.1 2.1M1 12h3M20 12h3M3.5 20.5l2.1-2.1M18.4 5.6l2.1-2.1"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><circle cx="12" cy="12" r="5" opacity={styles.mono ? "1" : "0.3"}></circle><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path></DuotoneIcon>
    );
    return (<Icon {...styleProps}><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></Icon>);
}

// Fix: Add `& React.SVGProps<SVGSVGElement>` to props type and spread props to underlying icon components
export const UserIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></Icon>);
    if (sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><polygon points="12 11 15 3 9 3"></polygon></Icon>);
    if (duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M12 11c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path><circle cx="12" cy="7" r="4"></circle><path d="M12 13c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></DuotoneIcon>
    );
    if (solid) return (<Icon solid {...styleProps}><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></Icon>);
};

export const BriefcaseIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M15 2H9v5h6V2zM2 7h20v14H2V7z"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M8 7h8v14H8z"></path><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"></path></Icon>);
    return (<Icon {...styleProps}><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></Icon>);
};

export const DollarSignIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></Icon>);
    if (sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M12 1v22M17 5H9l-3 3.5 3 3.5h8l3-3.5-3-3.5zM7 12l-3 3.5 3 3.5h11"></path></Icon>);
    if (duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M12 1v23"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></DuotoneIcon>
    );
    if (solid) return (<Icon solid {...styleProps}><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c2.14-.46 3.5-1.73 3.5-3.71 0-2.11-1.39-3.26-4.2-3.99z"></path></Icon>);
    return (<Icon {...styleProps}><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></Icon>);
};

export const PhoneIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M19 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></Icon>);
};

export const CnicIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M1 4h22v16H1zM1 10h22"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M4 6h16v2H4zM4 12h16v6H4z"></path><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zM20 18H4v-6h16v6zm0-10H4V6h16v2z"></path></Icon>);
    return (<Icon {...styleProps}><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></Icon>);
};

export const CalendarIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M3 4h18v18H3zM16 2v4M8 2v4M3 10h18"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M5 8h14v11H5z"></path><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"></path></Icon>);
    return (<Icon {...styleProps}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></Icon>);
};

export const MapPinIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M12 2L3 9.3V10a9 9 0 1 0 18 0v-.7L12 2zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M12 11.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></Icon>);
};

export const CpuIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M4 4h16v16H4zM9 9h6v6H9zM9 1V4h2V1zM13 1V4h2V1zM9 20v3h2v-3zM13 20v3h2v-3zM20 9h3v2h-3zM20 13h3v2h-3zM1 9h3v2H1zM1 13h3v2H1z"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><rect x="9" y="9" width="6" height="6" opacity={styles.mono ? "1" : "0.3"}></rect><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM9 20H5v-4h4v4zm0-6H5v-4h4v4zm6 6h-4v-4h4v4zm0-6h-4v-4h4v4zm6 6h-4v-4h4v4zm0-6h-4v-4h4v4z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-6l-2-2z"></path></Icon>);
    return (<Icon {...styleProps}><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></Icon>);
};

export const GiftIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7m-4-5s0 5 4 5 4-5 4-5"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M4 8h16v11H4z"></path><path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3s-3 1.34-3 3c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM4 8h16v11H4V8z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3s-3 1.34-3 3c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM4 8h16v11H4V8z"></path></Icon>);
    return (<Icon {...styleProps}><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></Icon>);
};

export const TrendingDownIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline><polyline points="17 18 23 18 23 12"></polyline></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M23 18l-9.5-9.5-5 5-7.5-7.5M17 18h6v-6"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M16 18l2.29-2.29-4.88-4.88-4 4L2 7.41 3.41 6l6 6 4-4 6.3 6.29L22 12v6z"></path><path d="M22 18h-6l-3.71-3.71-4 4L3.41 13.41 2 12l6-6 4 4 4.88-4.88L22 6z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M16 18l2.29-2.29-4.88-4.88-4 4L2 7.41 3.41 6l6 6 4-4 6.3 6.29L22 12v6z"></path></Icon>);
    return (<Icon {...styleProps}><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline><polyline points="17 18 23 18 23 12"></polyline></Icon>);
};

export const GlobeIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M21.17 8.83l-3.41-3.41a2 2 0 0 0-2.83 0L2 18.34V22h3.66l12.92-12.91a2 2 0 0 0 0-2.83zM18 2l4 4"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"></path><path d="M12 4c-4.42 0-8 3.58-8 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8z" opacity={styles.mono ? "1" : ".3"}></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"></path></Icon>);
    return (<Icon {...styleProps}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></Icon>);
};

export const PlusCircleIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M2 12l10 10 10-10L12 2zM11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M12 4c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8zm5 9h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"></path><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v4h4v2h-4v4h-2v-4H7v-2h4V7z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"></path></Icon>);
    return (<Icon {...styleProps}><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></Icon>);
};

export const FilePlusIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M14 2H6v20h12V8l-6-6zM11 19v-4H7v-2h4v-4h2v4h4v2h-4v4h-2z"></path><polyline points="14 2 14 8 20 8"></polyline></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M13 9H18.5L13 3.5V9zM6 2h8l6 6v12H6z"></path><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM9 15h2v2c0 .55.45 1 1 1s1-.45 1-1v-2h2c.55 0 1-.45 1-1s-.45-1-1-1h-2v-2c0-.55-.45-1-1-1s-1 .45-1 1v2H9c-.55 0-1 .45-1 1s.45 1 1 1zm4-4V3.5L18.5 9H13z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 14h-3v3h-2v-3H8v-2h3v-3h2v3h3v2zm-3-7V3.5L18.5 9H13z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></Icon>);
};

export const BuildingIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><line x1="9" y1="9" x2="15" y2="15"></line><line x1="15" y1="9" x2="9" y2="15"></line></Icon>);
    if (sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M2 22h20V2L12 7 2 2v20zM10 12H6v-2h4v2zm0 4H6v-2h4v2zm0 4H6v-2h4v2zm8-8h-4v2h4v-2zm0 4h-4v2h4v-2zm0 4h-4v2h4v-2z"></path></Icon>);
    if (duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M10 19H4v-2h6v2zm0-4H4v-2h6v2zm0-4H4V9h6v2zm0-4H4V5h6v2zm8 12h-6v-2h6v2zm0-4h-6v-2h6v2zm0-4h-6V9h6v2zm0-4h-6V5h6v2z"></path><path d="M2 20h20V4H2v16zM6 6h2v2H6V6zm0 4h2v2H6v-2zm0 4h2v2H6v-2zm0 4h2v2H6v-2zm12 0h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2z"></path></DuotoneIcon>
    );
    if (solid) return (<Icon solid {...styleProps}><path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"></path></Icon>);
    return (<Icon {...styleProps}><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><line x1="9" y1="9" x2="15" y2="15"></line><line x1="15" y1="9" x2="9" y2="15"></line></Icon>);
};

export const PaletteIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c2.52 0 4.572-2.052 4.572-4.572V12c0-5.5-4.5-10-10-10z"></path></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M12 2a10 10 0 1 0 10 10c0-5-3-9-8-10zm-1 3.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm4 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-6 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm4 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c2.52 0 4.572-2.052 4.572-4.572V12c0-5.5-4.5-10-10-10z" opacity={styles.mono ? "1" : ".3"}></path><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"></path></Icon>);
    return (<Icon {...styleProps}><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c2.52 0 4.572-2.052 4.572-4.572V12c0-5.5-4.5-10-10-10z"></path></Icon>);
};

export const CheckIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><polyline points="20 6 9 17 4 12"></polyline></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M20 6L9 17l-5-5"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" opacity={styles.mono ? "1" : ".3"}></path><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></Icon>);
    return (<Icon {...styleProps}><polyline points="20 6 9 17 4 12"></polyline></Icon>);
};

export const UploadIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M21 15v4H3v-4M17 8l-5-5-5 5M12 3v12"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path d="M9 16h6v-6h4l-7-7-7 7h4zM5 18h14v2H5z" opacity={styles.mono ? "1" : ".3"}></path><path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></Icon>);
};

// Fix: Add `& React.SVGProps<SVGSVGElement>` to props type and spread props to underlying icon components to allow className and other SVG attributes.
export const DownloadIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M21 15v4H3v-4M7 10l5 5 5-5M12 15V3"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18h14v2H5z" opacity={styles.mono ? "1" : ".3"}></path><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></Icon>);
};

export const SaveIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></Icon>);
    if (sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M19 21H5V3h11l5 5v11zM17 21v-8H7v8M7 3v5h8"></path></Icon>);
    if (duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M7 13h10v8H7z"></path><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"></path></DuotoneIcon>
    );
    if (solid) return (<Icon solid {...styleProps}><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></Icon>);
};

export const PlusIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M12 5v14M5 12h14"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" opacity={styles.mono ? "1" : ".3"}></path><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"></path></Icon>);
    return (<Icon {...styleProps}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></Icon>);
};

export const CreditCardIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M1 4h22v16H1zM1 10h22"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M4 6h16v2H4zM4 12h16v6H4z"></path><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"></path></Icon>);
    return (<Icon {...styleProps}><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></Icon>);
};

export const HelpCircleIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1 15v-2h2v2zm2-4h-2c0-3 3-2.25 3-5a2 2 0 0 0-4 0h-2a4 4 0 0 1 8 0c0 3.75-5 3-5 5z"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path d="M12 4c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8zm-1 14h2v-2h-2v2zm0-4h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5z" opacity={styles.mono ? "1" : ".3"}></path><path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM12 6c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"></path></Icon>);
    return (<Icon {...styleProps}><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></Icon>);
};

export const ArrowUpIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M12 19V5M5 12l7-7 7 7"></path></Icon>);
    return (<Icon {...styleProps}><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></Icon>);
}
export const ArrowDownIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M12 5v14M19 12l-7 7-7-7"></path></Icon>);
    return (<Icon {...styleProps}><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></Icon>);
}

export const BankIcon: React.FC<IconStyleProps> = (styles) => {
    const styleProps = getStyleProps(styles, {});
    if (styles.lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M3 21h18M5 10v10h14V10M12 2l8 8H4l8-8z"></path></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M3 21h18M5 10v10h14V10M12 2l8 8H4l8-8z"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M4 10h3v7H4zM10 10h3v7h-3zM17 10h3v7h-3z"></path><path d="M2 22h20v-2H2v2zM4 10h3v7H4v-7zm6 0h3v7h-3v-7zm-1-7l-1 1-1-1-5 5v2h16v-2l-5-5zm8 7h3v7h-3v-7z"></path></DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M4 10h3v7H4v-7zm6 0h3v7h-3v-7zm-1-7l-1 1-1-1-5 5v2h16v-2l-5-5zm8 7h3v7h-3v-7zM2 22h20v-2H2v2z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M3 21h18M5 10v10h14V10M12 2l8 8H4l8-8z"></path></Icon>);
};

export const BarChartIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></Icon>);
    if (styles.sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M12 20V10M18 20V4M6 20V16"></path></Icon>);
    if (styles.duotone) return (
        <DuotoneIcon {...styleProps}>
            <path opacity={styles.mono ? "1" : "0.3"} d="M10 10h4v10h-4zM16 16h4v4h-4zM4 4h4v16H4z"></path>
            <path d="M2 22h20V2L2 22zm2-18h4v16H4V4zm6 6h4v10h-4v-10zm6 6h4v4h-4v-4z"></path>
        </DuotoneIcon>
    );
    if (styles.solid) return (<Icon solid {...styleProps}><path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"></path></Icon>);
    return (<Icon {...styleProps}><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></Icon>);
};

export const EmbroideryIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 19v-5" />
    <path d="M9 14l-4-4 2-2 4 4" />
    <path d="M15 14l4-4-2-2-4 4" />
    <path d="M12 14c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
    <path d="M12 5V2" />
  </svg>
);

export const LockIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></Icon>);
    if (sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M3 11h18v11H3zM7 11V7a5 5 0 0 1 10 0v4"></path></Icon>);
    if (duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M12 17c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm-1-7h2V8c0-1.1-.9-2-2-2s-2 .9-2 2v2h2z"></path><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.65 1.35-3 3-3s3 1.35 3 3v2H9z"></path></DuotoneIcon>
    );
    if (solid) return (<Icon solid {...styleProps}><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"></path></Icon>);
    return (<Icon {...styleProps}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></Icon>);
};

export const CameraIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></Icon>);
    if (sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></Icon>);
    if (duotone) return (
        <DuotoneIcon {...styleProps}><circle cx="12" cy="13" r="4" opacity={styles.mono ? "1" : "0.3"}></circle><path d="M20 4h-3.17L15 2H9L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-8 11c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"></path></DuotoneIcon>
    );
    if (solid) return (<Icon solid {...styleProps}><circle cx="12" cy="13" r="3.2"></circle><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></Icon>);
};

export const FaceIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></Icon>);
    if (sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></Icon>);
    if (duotone) return (
        <DuotoneIcon {...styleProps}><circle cx="12" cy="12" r="10" opacity={styles.mono ? "1" : "0.3"}></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></DuotoneIcon>
    );
    if (solid) return (<Icon solid {...styleProps}><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-5-6c.78 2.34 2.72 4 5 4s4.22-1.66 5-4H7zm-1-4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm8 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"></path></Icon>);
    return (<Icon {...styleProps}><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></Icon>);
};

export const TerminalIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></Icon>);
    if (sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M4 17l6-6-6-6M12 19h8"></path></Icon>);
    if (duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M4 17l6-6-6-6v12zm8 2h8v-2h-8v2z"></path><path d="M10 11L4 5v12l6-6z m2 8h8v-2h-8v2z"></path></DuotoneIcon>
    );
    if (solid) return (<Icon solid {...styleProps}><path d="M20 4H4c-1.11 0-2 .9-2 2v12c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM4 17l6-6-6-6v12zm8 2h8v-2h-8v2z"></path></Icon>);
    return (<Icon {...styleProps}><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></Icon>);
};

export const ClipboardIcon: React.FC<IconStyleProps & React.SVGProps<SVGSVGElement>> = ({ solid, duotone, sharp, lineal, bold, light, soft, neon, mono, ...props }) => {
    const styles = { solid, duotone, sharp, lineal, bold, light, soft, neon, mono };
    const styleProps = getStyleProps(styles, props);
    if (lineal) return (<Icon strokeWidth="1.5" {...styleProps}><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></Icon>);
    if (sharp) return (<Icon strokeLinejoin="miter" {...styleProps}><path d="M16 4h2v18H6V4h2M8 2h8v4H8z"></path></Icon>);
    if (duotone) return (
        <DuotoneIcon {...styleProps}><path opacity={styles.mono ? "1" : "0.3"} d="M8 7h8v12H8z"></path><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H8V7h8v10z"></path></DuotoneIcon>
    );
    if (solid) return (<Icon solid {...styleProps}><path d="M19 2h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14h-4v-2h4v2zm0-4h-4v-2h4v2zm0-4h-4V7h4v2z"></path></Icon>);
    return (<Icon {...styleProps}><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></Icon>);
};

export const MoreVerticalIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></Icon>
);

export const ShareIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></Icon>
);

export const SmartphoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></Icon>
);

export const EyeOffIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <Icon {...props}><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></Icon>
);