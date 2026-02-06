"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const onLogin = async () => {
    setIsLoading(true);
    try {
      await authClient.signIn.social({
        provider: "github",
        callbackURL: "http://localhost:3000",
      });
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black font-mono overflow-hidden relative selection:bg-green-500 selection:text-black">
      {/* Grid Background */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 65, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px'
        }}
      />

      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none z-50 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-10" />

      {/* Main Terminal Panel */}
      <div className="relative z-10 w-full max-w-md p-1">
        {/* Animated Border Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-emerald-500 to-green-500 opacity-50 blur-sm animate-pulse" />

        <div className="relative bg-black border border-green-500/50 shadow-[0_0_50px_rgba(0,255,65,0.15)] overflow-hidden">
          {/* Decorative Corner Markers */}
          <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-green-500" />
          <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-green-500" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-green-500" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-green-500" />

          <div className="p-8 flex flex-col items-center gap-8">
            {/* Header */}
            <div className="w-full text-center space-y-2">
              <h1
                className="text-4xl font-black tracking-widest text-green-500 drop-shadow-[0_0_10px_rgba(34,197,94,0.8)]"
                style={{ textShadow: '2px 2px 0px rgba(255,0,0,0.5), -2px -2px 0px rgba(0,0,255,0.5)' }}
              >
                CYBER_TERMINAL.EXE
              </h1>
              <div className="h-px w-full bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50" />
              <p className="text-xs text-green-500/70 tracking-[0.2em] animate-pulse">
                SYSTEM READY // WAITING FOR INPUT
              </p>
            </div>

            {/* Main Action Area */}
            <div className="w-full relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-500 group-hover:duration-200 animate-tilt"></div>
              <button
                onClick={onLogin}
                disabled={isLoading}
                className={cn(
                  "relative w-full h-20 bg-black border-2 border-green-500/50 text-green-400 text-2xl font-bold tracking-widest uppercase transition-all duration-200",
                  "hover:bg-green-500 hover:text-black hover:border-green-400 hover:shadow-[0_0_30px_rgba(34,197,94,0.6)]",
                  "focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-black",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  "group overflow-hidden"
                )}
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isLoading ? (
                    <span className="animate-pulse">INITIALIZING...</span>
                  ) : (
                    <>
                      <span className="text-3xl">&gt;</span>
                      SIGN IN
                      <span className="animate-pulse">_</span>
                    </>
                  )}
                </span>

                {/* Glitch Overlay on Hover */}
                <span className="absolute inset-0 bg-green-500/20 translate-x-[-100%] group-hover:animate-[glitch_0.3s_linear_infinite] pointer-events-none" />
              </button>
            </div>

            {/* Status Indicators */}
            <div className="w-full grid grid-cols-2 gap-4 text-[10px] md:text-xs">
              {[
                { label: 'HOVER', desc: 'Activate pulse mode' },
                { label: 'FOCUS', desc: 'Enable pink override' },
                { label: 'TYPE', desc: 'Cyberpunk glitch protocol' },
                { label: 'SCAN', desc: 'Real-time terminal scanning' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-green-500/60 group hover:text-green-400 transition-colors cursor-default">
                  <div className="w-1.5 h-1.5 bg-green-500/50 rounded-full group-hover:bg-green-400 group-hover:shadow-[0_0_5px_#22c55e]" />
                  <span className="font-bold tracking-wider opacity-50 group-hover:opacity-100">[{item.label}]</span>
                  <span className="opacity-40 group-hover:opacity-80 hidden md:inline">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom System Text */}
        <div className="mt-4 flex justify-between text-[10px] text-green-900 font-mono">
          <span>SECURE_CONNECTION: ESTABLISHED</span>
          <span className="animate-pulse">ID: 0x84F_99A</span>
        </div>
      </div>

      <style jsx global>{`
        @keyframes glitch {
          0% { transform: translate(0) }
          20% { transform: translate(-2px, 2px) }
          40% { transform: translate(-2px, -2px) }
          60% { transform: translate(2px, 2px) }
          80% { transform: translate(2px, -2px) }
          100% { transform: translate(0) }
        }
      `}</style>
    </div>
  );
}