import { useNavigate } from "react-router-dom";
import { Zap, Users, Trophy, ArrowRight } from "lucide-react";

const previewBoard = ["X", "O", "X", "O", "", "", "X", "", "O"];

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Zap,
      title: "Real-Time",
      description: "Instant moves synced across players with zero lag",
    },
    {
      icon: Users,
      title: "Multiplayer",
      description: "Challenge friends with a simple room code",
    },
    {
      icon: Trophy,
      title: "Competitive",
      description: "Track wins and prove you're the ultimate strategist",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      <header className="border-b border-slate-800/80">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 shadow-sm">
              <span className="text-lg font-bold text-sky-400">XO</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold tracking-tight">Live Tic-Tac-Toe</p>
              <p className="text-[11px] text-slate-400">Play with friends in real time</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate("/lobby")}
            className="hidden rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-sky-500/25 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:inline-flex sm:items-center sm:justify-center"
          >
            Enter Lobby
          </button>
        </div>
      </header>

      <main className="flex-1 pt-10">
        {/* Hero */}
        <section className="relative px-6">
          {/* Subtle radial glow */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-[520px] w-[520px] rounded-full bg-sky-500/10 blur-[120px]" />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-5xl flex-col items-center gap-12 py-16 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl text-center md:text-left">
            {/* Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/60 px-4 py-1.5 text-xs font-medium text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Multiplayer • Live rooms • No sign-up
              </div>

              <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Tic-Tac-Toe for
                <span className="block bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-300 bg-clip-text text-transparent">
                  real people, in real time.
                </span>
              </h1>

              <p className="mx-auto mb-8 max-w-md text-sm text-slate-400 sm:text-base">
                Host a room in seconds, share the code with a friend, and watch every move appear instantly on both boards.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => navigate("/lobby")}
                  className="inline-flex items-center justify-center rounded-full bg-sky-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-sky-500/25 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Play now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById("how-it-works")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 px-7 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-500/60 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  How it works
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 md:justify-start">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>Zero-sync latency</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  <span>Just share a room code</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-300" />
                  <span>No accounts, just play</span>
                </div>
              </div>
            </div>

            <div className="relative w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-xl shadow-sky-500/10 backdrop-blur md:w-auto">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-100">Live match preview</p>
                <p className="text-xs text-slate-400">You vs Friend</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {previewBoard.map((value, index) => (
                  <div
                    key={index}
                    className="flex h-16 w-16 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/60 text-2xl font-bold text-slate-100 shadow-sm sm:h-20 sm:w-20"
                  >
                    {value}
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <p>
                  Status: <span className="font-medium text-emerald-400">Waiting for opponent</span>
                </p>
                <p className="font-mono text-[11px] text-slate-500">ROOM • ABC123</p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-4 text-center text-3xl font-bold tracking-tight">
              How it <span className="bg-gradient-to-r from-sky-400 to-emerald-300 bg-clip-text text-transparent">works</span>
            </h2>
            <p className="mx-auto mb-14 max-w-md text-center text-sm text-slate-400 sm:text-base">
              Three quick steps to start playing with anyone, anywhere.
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                { step: "01", title: "Create or Join", desc: "Start a new game or enter a friend's room code" },
                { step: "02", title: "Wait for Opponent", desc: "Share your code and wait for them to connect" },
                { step: "03", title: "Play & Win", desc: "Take turns, outsmart your opponent, claim victory" },
              ].map((item) => (
                <div
                  key={item.step}
                  className="group relative rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm transition hover:border-sky-500/60 hover:shadow-sky-500/20"
                >
                  <span className="font-mono text-sm text-sky-400/70 transition-colors group-hover:text-sky-300">
                    {item.step}
                  </span>
                  <h3 className="mt-3 mb-2 text-base font-semibold text-slate-50">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-slate-800/80 px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="text-center group">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 transition-colors duration-200 group-hover:border-sky-500/60">
                    <feature.icon className="h-5 w-5 text-sky-400" />
                  </div>
                  <h3 className="mb-2 font-semibold text-slate-50">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-800/80 px-6 py-8 text-center">
          <p className="text-xs text-slate-500 sm:text-sm">
            Built with precision. Play with passion. Share the room code and start playing.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Landing;
