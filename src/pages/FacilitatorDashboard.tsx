import { useState } from "react";
import { useNavigate } from "react-router";
import { LogOut } from "lucide-react";
import { PageHeader, buttonClass } from "../components/ui";
import { Reveal } from "../components/Reveal";
import VideoPlayer from "../components/VideoPlayer";
import { facilitatorVideos } from "../data/facilitatorVideos";
import { assetUrl } from "../data/site";
import { useFacilitatorAuth } from "../lib/facilitatorAuth";

export default function FacilitatorDashboard() {
  const { user, logout } = useFacilitatorAuth();
  const navigate = useNavigate();
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  async function handleLogout() {
    setSigningOut(true);
    await logout();
    navigate("/facilitator/login", { replace: true });
  }

  return (
    <>
      <title>Facilitator Resource Portal — Master Sustainability</title>
      <meta
        name="description"
        content="Training videos explaining every stage of the Master Sustainability business simulation."
      />

      {/* ────────── PORTAL HEADER ────────── */}
      <PageHeader
        image={assetUrl("images/facilitator-header.jpg")}
        imageAlt="Natural oak desk against a matte forest green wall with matte charcoal headphones, an open notebook, sage mug, and a laptop displaying a clean video training player"
        imagePosition="object-[62%_58%]"
        title="Facilitator Resource Portal."
        description="Training videos covering simulation setup, running cohort rounds, guiding participant decisions, and leading evidence-based debriefs."
      >
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleLogout}
            disabled={signingOut}
            className={buttonClass("inverse")}
          >
            <LogOut className="size-4" strokeWidth={1.75} aria-hidden />
            {signingOut ? "Signing Out" : "Sign Out"}
          </button>
          {user && (
            <span className="text-xs text-white/70">
              Signed in as <strong className="font-medium text-white">{user.email}</strong>
            </span>
          )}
        </div>
      </PageHeader>

      {/* ────────── INLINE-PLAYABLE TRAINING VIDEOS ────────── */}
      <section className="bg-surface">
        <div className="container-page section-y">
          <div className="grid gap-6 md:grid-cols-2">
            {facilitatorVideos.map((video, i) => {
              const isActive = activeVideoId === video.id;

              return (
                <Reveal key={video.id} delay={(i % 2) * 80}>
                  <article
                    className={`group card-hover relative flex h-full flex-col overflow-hidden rounded-lg border bg-white ${
                      isActive
                        ? "border-forest/45 shadow-[0_14px_30px_-14px_rgba(24,61,50,0.18)]"
                        : "border-line"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 top-0 z-10 h-0.5 bg-forest transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                    />

                    {/* Inline video player plays directly inside the card */}
                    <VideoPlayer
                      video={video}
                      isActive={isActive}
                      onActivate={() => setActiveVideoId(video.id)}
                    />

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <p className="text-xs font-semibold tracking-[0.06em] text-forest uppercase">
                        {video.category}
                      </p>

                      <h2 className="mt-2 font-display text-2xl leading-snug text-charcoal transition-colors duration-200 group-hover:text-forest">
                        {video.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                        {video.summary}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
