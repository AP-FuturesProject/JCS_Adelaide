"use client";

import Script from "next/script";
import ContactCta from "@/components/ContactCta";

/* Unlisted Vimeo upload: the privacy hash (h=...) has to ride on the player
   URL or the embed is rejected. Press-to-play with sound — the hero teaser is
   the one that autoplays, and two autoplaying videos would fight. */
const CAST_VIDEO = {
  title: "Jesus Christ Superstar Adelaide — Cast Announcement",
  src:
    "https://player.vimeo.com/video/1247464252?h=01d2f85e5d&badge=0&autopause=0" +
    "&player_id=0&app_id=58479&playsinline=1",
};

export default function CastAnnouncement() {
  return (
    <section className="cast-section">
      <div className="cast-section__inner">
        <div className="video-wrap">
          <iframe
            src={CAST_VIDEO.src}
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            title={CAST_VIDEO.title}
          />
        </div>

        <ContactCta variant="compact" />
      </div>

      {/* Same src as the hero's, so next/script loads it once for both. */}
      <Script src="https://player.vimeo.com/api/player.js" strategy="afterInteractive" />
    </section>
  );
}
