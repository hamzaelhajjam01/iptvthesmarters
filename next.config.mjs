import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true
  },
  typescript: {
    ignoreBuildErrors: true
  },
  eslint: {
    ignoreDuringBuilds: true
  },
  async redirects() {
    return [
          {
                "source": "/:path*",
                "has": [
                      {
                            "type": "host",
                            "value": "www.thesmartersiptv.com"
                      }
                ],
                "destination": "https://thesmartersiptv.com/:path*",
                "permanent": true
          },
          {
                "source": "/guides/how-to-setup-iptv-smarters-pro-on-firestick/",
                "destination": "/guides/install-iptv-smarters-pro-on-firestick/",
                "permanent": true
          },
          {
                "source": "/:lang/guides/how-to-setup-iptv-smarters-pro-on-firestick/",
                "destination": "/:lang/guides/install-iptv-smarters-pro-on-firestick/",
                "permanent": true
          },
          {
                "source": "/itemap.xml",
                "destination": "/sitemap.xml",
                "permanent": true
          },
          {
                "source": "/sitemap_index.xml",
                "destination": "/sitemap.xml",
                "permanent": true
          },
          {
                "source": "/products/4k-hdmi-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/4k-hevc-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/4k-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/4k-live-iptv/",
                "destination": "/products/4k-iptv/",
                "permanent": true
          },
          {
                "source": "/products/4k-streaming-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/apollo-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/auiptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/best-4-channel-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/best-encoder-for-hotel-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/best-encoder-for-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/best-hdmi-to-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/best-iptv-2025/",
                "destination": "/products/best-iptv/",
                "permanent": true
          },
          {
                "source": "/products/best-iptv-player/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/best-iptv-provider/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/best-iptv-providers/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/best-iptv-reddit/",
                "destination": "/products/iptv-reddit/",
                "permanent": true
          },
          {
                "source": "/products/best-iptv-service/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/best-iptv-service-2026/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/best-iptv-service-reddit/",
                "destination": "/products/iptv-reddit/",
                "permanent": true
          },
          {
                "source": "/products/best-iptv-services/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/best-rack-mount-encoder-for-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/boss-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/broadcast-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/budget-iptv-for-uk/",
                "destination": "/products/iptv-uk/",
                "permanent": true
          },
          {
                "source": "/products/compare-iptv-encoders-for-professional-use/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/epix-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/extreme-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/failed-to-authorize-iptv-smarters/",
                "destination": "/pricing/",
                "permanent": true
          },
          {
                "source": "/products/free-popular-iptv-playlist/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/gamma-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/github-iptv/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/guru-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/h-264-hdmi-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/hardware-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/hdmi-encoder-for-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/hdmi-encoder-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/hdmi-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/hdmi-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/hdmi-to-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/hdmi-to-iptv-converter/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/hdmi-to-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/headend-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/hevc-hdmi-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/home-telecom-m3u/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/https-iptv-org-github-io-iptv-index-m3u/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/indian-iptv/",
                "destination": "/pricing/",
                "permanent": true
          },
          {
                "source": "/products/internet-protocol-television/",
                "destination": "/guides/what-is-iptv/",
                "permanent": true
          },
          {
                "source": "/products/internet-protocol-television-service/",
                "destination": "/guides/what-is-iptv/",
                "permanent": true
          },
          {
                "source": "/products/internet-protocol-tv/",
                "destination": "/guides/what-is-iptv/",
                "permanent": true
          },
          {
                "source": "/products/ip-television/",
                "destination": "/guides/what-is-iptv/",
                "permanent": true
          },
          {
                "source": "/products/ip-televizia/",
                "destination": "/guides/what-is-iptv/",
                "permanent": true
          },
          {
                "source": "/products/ip-televizija/",
                "destination": "/guides/what-is-iptv/",
                "permanent": true
          },
          {
                "source": "/products/ip-tv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/ip-tv-box/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/ip-tv-provider/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/ip-tv-sat-n-al/",
                "destination": "/products/iptv-subscription/",
                "permanent": true
          },
          {
                "source": "/products/ipbd-tv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/ipexo-iptv-player-code/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/iplay/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-4k/",
                "destination": "/products/4k-iptv/",
                "permanent": true
          },
          {
                "source": "/products/iptv-abonnement/",
                "destination": "/products/iptv-subscription/",
                "permanent": true
          },
          {
                "source": "/products/iptv-app/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/iptv-apps/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/iptv-box/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-editor/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/iptv-encoder-4k-hevc/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/iptv-encoder-box/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/iptv-encoder-encoders/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/iptv-encoder-for-hotel/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/iptv-encoder-hdmi/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/iptv-encoders/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/iptv-equipment/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-every-month-subscribe/",
                "destination": "/products/iptv-subscription/",
                "permanent": true
          },
          {
                "source": "/products/iptv-extreme/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-free-trial/",
                "destination": "/products/free-iptv/",
                "permanent": true
          },
          {
                "source": "/products/iptv-funzionanti/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-github/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/iptv-hd-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/iptv-hdmi-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/iptv-headend/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/iptv-italiane-4k/",
                "destination": "/products/4k-iptv/",
                "permanent": true
          },
          {
                "source": "/products/iptv-org/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/iptv-org-2/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/iptv-org-3/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/iptv-org-iptv/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/iptv-player-for-windows/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/iptv-premium/",
                "destination": "/products/best-iptv/",
                "permanent": true
          },
          {
                "source": "/products/iptv-pro/",
                "destination": "/products/best-iptv/",
                "permanent": true
          },
          {
                "source": "/products/iptv-provider/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-providers/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-sat-n-al/",
                "destination": "/products/iptv-subscription/",
                "permanent": true
          },
          {
                "source": "/products/iptv-schedule/",
                "destination": "/guides/what-is-iptv/",
                "permanent": true
          },
          {
                "source": "/products/iptv-service/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-service-provider/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-service-providers/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-services/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-smart/",
                "destination": "/products/smart-iptv/",
                "permanent": true
          },
          {
                "source": "/products/iptv-smart-player/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/iptv-smarter/",
                "destination": "/pricing/",
                "permanent": true
          },
          {
                "source": "/products/iptv-smarters/",
                "destination": "/pricing/",
                "permanent": true
          },
          {
                "source": "/products/iptv-smarters-failed-to-authorize/",
                "destination": "/pricing/",
                "permanent": true
          },
          {
                "source": "/products/iptv-smarters-player/",
                "destination": "/pricing/",
                "permanent": true
          },
          {
                "source": "/products/iptv-smarters-plus/",
                "destination": "/pricing/",
                "permanent": true
          },
          {
                "source": "/products/iptv-smarters-pro/",
                "destination": "/pricing/",
                "permanent": true
          },
          {
                "source": "/products/iptv-smarters-pro-subscription/",
                "destination": "/pricing/",
                "permanent": true
          },
          {
                "source": "/products/iptv-stream/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-stream-player/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/iptv-streaming/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-streaming-service/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-streaming-services/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-subscribe/",
                "destination": "/products/iptv-subscription/",
                "permanent": true
          },
          {
                "source": "/products/iptv-suppliers/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-trends/",
                "destination": "/guides/what-is-iptv/",
                "permanent": true
          },
          {
                "source": "/products/iptv-tv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptv-video-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/iptv-what/",
                "destination": "/guides/what-is-iptv/",
                "permanent": true
          },
          {
                "source": "/products/iptvgreat/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/iptvx/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/is-iptv-legal/",
                "destination": "/guides/what-is-iptv/",
                "permanent": true
          },
          {
                "source": "/products/kemo-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/king-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/layerseven-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/lista-iptv-de-pago-con-canales-en-vivo/",
                "destination": "/products/iptv-subscription/",
                "permanent": true
          },
          {
                "source": "/products/live-streaming-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/low-latency-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/lux-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/m3u/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/m3u-iptv/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/m3u-player/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/marinios-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/mom-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/multicast-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/nbc-tv-show-live-stream-free-iptv/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/newest-free-global-iptv/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/playtv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/pro-video-instruments-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/professional-hdmi-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/ptv-stream-player/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/public-iptv-playlist/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/pvi-encoder-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/rack-mount-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/recommend-an-hdmi-encoder-for-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/reddit-best-iptv/",
                "destination": "/products/iptv-reddit/",
                "permanent": true
          },
          {
                "source": "/products/reddit-iptv/",
                "destination": "/products/iptv-reddit/",
                "permanent": true
          },
          {
                "source": "/products/reflexsat-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/sdi-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/sdi-to-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/smarters-iptv/",
                "destination": "/pricing/",
                "permanent": true
          },
          {
                "source": "/products/smarters-iptv-pro/",
                "destination": "/pricing/",
                "permanent": true
          },
          {
                "source": "/products/smartiflix-iptv/",
                "destination": "/products/smart-iptv/",
                "permanent": true
          },
          {
                "source": "/products/sonix-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/srt-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/strng-iptv-8k/",
                "destination": "/products/4k-iptv/",
                "permanent": true
          },
          {
                "source": "/products/subscribe-iptv/",
                "destination": "/products/iptv-subscription/",
                "permanent": true
          },
          {
                "source": "/products/suggest-a-budget-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/tivimate-iptv-player/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/top-rated-iptv/",
                "destination": "/products/best-iptv/",
                "permanent": true
          },
          {
                "source": "/products/trex-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/vecaster-hotel-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/veplayer-iptv-decoder/",
                "destination": "/products/iptv-player/",
                "permanent": true
          },
          {
                "source": "/products/watch-nbc-live-iptv/",
                "destination": "/products/iptv-playlist/",
                "permanent": true
          },
          {
                "source": "/products/what-is-iptv/",
                "destination": "/guides/what-is-iptv/",
                "permanent": true
          },
          {
                "source": "/products/what-is-the-best-iptv-encoder/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/what-is-the-best-video-encoder-for-iptv/",
                "destination": "/products/iptv-encoder/",
                "permanent": true
          },
          {
                "source": "/products/xcodes-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/xtream-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/xtreme-hd-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/xtreme-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/xtremehd-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          },
          {
                "source": "/products/xtremhd-iptv/",
                "destination": "/iptv-services/",
                "permanent": true
          }
    ];
  },
  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(__dirname);
    return config;
  }
};

export default nextConfig;
