import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import { BackgroundEffects } from "@/components/background-effects";
import IndexPage from "@/pages/index";

// The landing page renders on first paint for most visitors, so it is bundled
// with the entry instead of behind a lazy() boundary. That removes the blank
// screen and spinner that used to show while its chunk was fetched.
const RoomsPage = lazy(() => import("@/pages/rooms"));
const RoomPage = lazy(() => import("@/pages/room"));
const CreateRoom = lazy(() => import("@/pages/createRoom"));
const Instructions = lazy(() => import("@/pages/instructions"));
const Quick = lazy(() => import("@/pages/quick"));
const NotFoundPage = lazy(() => import("@/pages/notFound"));

function LoadingFallback() {
  return (
    <div aria-busy="true" className="flex h-dvh items-center justify-center">
      <span className="animate-pulse-dot size-2 rounded-full bg-blue-500" />
    </div>
  );
}

function App() {
  return (
    <>
      <BackgroundEffects />
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route element={<IndexPage />} path="/" />
          <Route element={<CreateRoom />} path="/create" />
          <Route element={<RoomPage />} path="/room/:roomId" />
          <Route element={<RoomsPage />} path="/rooms" />
          <Route element={<Instructions />} path="/instructions" />
          <Route element={<Quick />} path="/quick" />
          <Route element={<NotFoundPage />} path="*" />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
