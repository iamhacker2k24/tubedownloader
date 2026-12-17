import { getSiteUrl } from "@/lib/site";

export function SeoJsonLd() {
  const siteUrl = getSiteUrl();

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "A2ZDownloader",
    url: siteUrl,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript",
    description:
      "Free online video and audio downloader supporting YouTube, Instagram Reels, Facebook, X/Twitter, TikTok, Threads, LinkedIn, TeraBox, Spotify, and 35+ platforms.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Download Video + Audio, Video Only, and Audio Only streams",
      "Supports 35+ video and audio platforms",
      "HD and 4K stream extraction",
      "No registration or software installation required",
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Which platforms can I download from?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can extract download links from YouTube, Instagram, Facebook, X / Twitter, Threads, LinkedIn, TeraBox, Spotify, TikTok, Reddit, Vimeo, Pinterest, and 25+ other platforms.",
        },
      },
      {
        "@type": "Question",
        name: "Can I download audio-only files?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. After fetching links, switch to the Audio Only tab to view and download standalone audio streams.",
        },
      },
      {
        "@type": "Question",
        name: "Does it work on private accounts or DRM-protected videos?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Only publicly accessible media links are supported. Private profiles, login-gated content, and DRM-protected streams cannot be extracted.",
        },
      },
      {
        "@type": "Question",
        name: "Where are downloaded files saved?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Files are saved directly to your browser or device default Downloads folder.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
