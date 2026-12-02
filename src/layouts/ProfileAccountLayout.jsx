import MainLayout from "../layouts/MainLayout";
import { NavLink, Outlet } from "react-router";

export default function ProfileAccountLayout() {
  return (
    <MainLayout>
      <section className='hero-section-two'>
        <div className='hero-text-box-two'>
          <span className='eyebrow-heading text-[11px] text-font-tertiary'>
            Citizen Management
          </span>
          <h1 className='title text-3xl lg:text-4xl'>Account & Case History</h1>
        </div>
      </section>
      <section className='w-full flex items-center gap-0.75 md:gap-1.25 pb-3.25 border-b border-border-primary text-nowrap overflow-x-auto'>
        <NavLink to={"/profile/my-report"}>
          {({ isActive }) => (
            <span
              className={
                isActive
                  ? "w-fit flex items-center gap-1.5 px-2 lg:px-3.25 py-1 lg:py-2.5 rounded-full text-[10px] lg:text-[13px] font-medium text-font-quaternary bg-bg-primary"
                  : "w-fit flex items-center gap-1.5 px-2 lg:px-3.25 py-1 lg:py-2.5 rounded-full text-[10px] lg:text-[13px] font-medium text-font-secondary bg-inherit"
              }>
              My complaints
            </span>
          )}
        </NavLink>
        <NavLink to={"/profile/edit-profile"}>
          {({ isActive }) => (
            <span
              className={
                isActive
                  ? "w-fit flex items-center gap-1.5 px-2 lg:px-3.25 py-1 lg:py-2.5 rounded-full text-[10px] lg:text-[13px] font-medium text-font-quaternary bg-bg-primary"
                  : "w-fit flex items-center gap-1.5 px-2 lg:px-3.25 py-1 lg:py-2.5 rounded-full text-[10px] lg:text-[13px] font-medium text-font-secondary bg-inherit"
              }>
              Profile
            </span>
          )}
        </NavLink>
        <NavLink to={"/profile/notifications-preference"}>
          {({ isActive }) => (
            <span
              className={
                isActive
                  ? "w-fit flex items-center gap-1.5 px-2 lg:px-3.25 py-1 lg:py-2.5 rounded-full text-[10px] lg:text-[13px] font-medium text-font-quaternary bg-bg-primary"
                  : "w-fit flex items-center gap-1.5 px-2 lg:px-3.25 py-1 lg:py-2.5 rounded-full text-[10px] lg:text-[13px] font-medium text-font-secondary bg-inherit"
              }>
              Notifications
            </span>
          )}
        </NavLink>
        <NavLink to={"/profile/privacy-data"}>
          {({ isActive }) => (
            <span
              className={
                isActive
                  ? "w-fit flex items-center gap-1.5 px-2 lg:px-3.25 py-1 lg:py-2.5 rounded-full text-[10px] lg:text-[13px] font-medium text-font-quaternary bg-bg-primary"
                  : "w-fit flex items-center gap-1.5 px-2 lg:px-3.25 py-1 lg:py-2.5 rounded-full text-[10px] lg:text-[13px] font-medium text-font-secondary bg-inherit"
              }>
              Privacy & data
            </span>
          )}
        </NavLink>
        <NavLink to={"/profile/security"}>
          {({ isActive }) => (
            <span
              className={
                isActive
                  ? "w-fit flex items-center gap-1.5 px-2 lg:px-3.25 py-1 lg:py-2.5 rounded-full text-[10px] lg:text-[13px] font-medium text-font-quaternary bg-bg-primary"
                  : "w-fit flex items-center gap-1.5 px-2 lg:px-3.25 py-1 lg:py-2.5 rounded-full text-[10px] lg:text-[13px] font-medium text-font-secondary bg-inherit"
              }>
              Security
            </span>
          )}
        </NavLink>
      </section>
      <Outlet />
    </MainLayout>
  );
}
