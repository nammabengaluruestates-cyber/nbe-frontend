import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import FloatingActions from "./FloatingActions";
import ScrollRestoration from "./ScrollRestoration";
import PageTransition from "./PageTransition";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col w-full">
      <ScrollRestoration />
      <Header />
      <main className="flex-1 w-full pb-24">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
