import { Outlet } from "react-router-dom";
import TransitionCircle from "@/components/atoms/TransitionCircle";
import Sidebar from "@/components/organisms/Sidebar";
import usePageTransition from "@/hooks/usePageTransition";
import { useTheme } from "@/hooks/useTheme";
import Cursor from "../organisms/Cursor";

export default function MainLayout() {
  const { theme, toggle } = useTheme();
  const { goTo, circleProps } = usePageTransition();

  return (
    <>
      <div className="min-h-dvh">
        <Sidebar theme={theme} onToggleTheme={toggle} onNavigate={goTo} />
        <main className="ps-(--rail-w)">
          <Outlet />
        </main>
        <TransitionCircle {...circleProps} />
      </div>
      <Cursor />
    </>
  );
}
