import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  Controller,
  Group,
  LightningIcon,
  KeyboardIcon,
} from "@/components/icons";
import DefaultLayout from "@/layouts/default";
import { HomeButton } from "@/components/home-button";
import { Footer } from "@/components/footer";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function IndexPage() {
  usePageMeta({
    title: "Play Ultimate Tic-Tac-Toe Online",
    description:
      "Play Ultimate Tic-Tac-Toe online for free. Challenge friends, join public rooms, or practice against AI. Nine boards, one champion.",
    path: "/",
  });

  const navigate = useNavigate();
  const [roomId, setRoomId] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (roomId.trim() && roomId.length === 6) {
      navigate(`/room/${roomId}`);
    }
  };

  const handleRoomIdInput = (value: string) => {
    setRoomId(value.replace(/[^0-9]/g, ""));
  };

  return (
    <DefaultLayout pageScrollable>
      <section className="relative z-10 mx-auto flex h-full w-full max-w-4xl flex-col items-center justify-center gap-8 py-4 md:py-6">
        {/* Main Title */}
        <h1 className="animate-fade-in-up text-center text-6xl font-black tracking-tight select-none sm:text-7xl md:text-8xl lg:text-9xl">
          <span className="text-slate-900 dark:text-white">Ultimate</span>
          <span className="text-blue-500">XO</span>
        </h1>

        {/* Primary Action Buttons */}
        <div
          className="animate-fade-in-up flex w-full max-w-2xl flex-col justify-center gap-4 sm:flex-row sm:gap-6"
          style={{ animationDelay: "150ms" }}
        >
          {/* Play Button */}
          <HomeButton as={Link} to="/create" variant="primary">
            <Controller
              className="transition-transform group-hover:rotate-12"
              size={24}
            />
            Play
          </HomeButton>

          {/* Quick Play Button */}
          <HomeButton as={Link} to="/quick" variant="secondary">
            <LightningIcon
              className="text-slate-400 dark:text-slate-400"
              size={24}
            />
            Quick Play
          </HomeButton>

          {/* Rooms Button */}
          <HomeButton as={Link} to="/rooms" variant="secondary">
            <Group className="text-slate-400 dark:text-slate-400" size={24} />
            Rooms
          </HomeButton>
        </div>

        {/* Divider with Text */}
        <div
          className="animate-fade-in-dim flex w-full max-w-lg items-center gap-4 opacity-60"
          style={{ animationDelay: "300ms" }}
        >
          <div className="h-px flex-grow bg-gradient-to-r from-transparent to-slate-300 dark:to-slate-700" />
          <span className="text-xs font-bold tracking-widest whitespace-nowrap text-slate-500 uppercase">
            Join an existing game
          </span>
          <div className="h-px flex-grow bg-gradient-to-l from-transparent to-slate-300 dark:to-slate-700" />
        </div>

        {/* Room Entry Section */}
        <form
          className="animate-fade-in-up w-full max-w-lg"
          style={{ animationDelay: "400ms" }}
          onSubmit={handleSubmit}
        >
          <div className="dark:shadow-neon-input flex w-full items-center rounded-2xl border border-slate-300 bg-white p-2 pl-4 shadow-sm transition-all duration-300 hover:border-blue-500/60 hover:shadow-md dark:border-blue-500/30 dark:bg-[#020408]">
            <KeyboardIcon
              className="mr-3 shrink-0 text-slate-400 dark:text-slate-500"
              size={20}
            />
            <input
              className="min-w-0 flex-grow bg-transparent text-lg text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-600"
              inputMode="numeric"
              maxLength={6}
              name="roomId"
              placeholder="Enter Room ID"
              value={roomId}
              onChange={(event) => handleRoomIdInput(event.target.value)}
            />
            <button
              className="ml-2 shrink-0 rounded-full bg-blue-600 px-6 py-2 font-bold whitespace-nowrap text-white shadow-lg shadow-blue-600/30 transition-all duration-200 hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={roomId.length !== 6}
              type="submit"
            >
              Join
            </button>
          </div>
        </form>
      </section>

      <Footer />
    </DefaultLayout>
  );
}
