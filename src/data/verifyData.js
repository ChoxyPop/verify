// Lista de dominios conocidos para asignar iconos automáticamente
export const domainRegistry = [
  { host: "bgm.tv", icon: "ic:baseline-tv", useAt: true },
  { host: "patreon.com", icon: "logos:patreon", useAt: true },
  { host: "sticker.ly", icon: "material-symbols:sticker", useAt: true },
  { host: "wa.me", icon: "uil:whatsapp-alt", useAt: true },
  { host: "whatsapp.com", icon: "uil:whatsapp-alt", useAt: true },
  { host: "trustpilot.com", icon: "simple-icons:trustpilot", useAt: true },
  { host: "epicgames.com", icon: "cib:epic-games", useAt: true },
  { host: "spotify.com", icon: "logos:spotify-icon", useAt: true },
  { host: "wattpad.com", icon: "simple-icons:wattpad", useAt: true },
  { host: "soundcloud.com", icon: "streamline-logos:soundcloud-logo-block", useAt: true },
  { host: "dailymotion.com", icon: "streamline-logos:dailymotion-logo-block", useAt: true },
  { host: "vimeo.com", icon: "logos:vimeo-icon", useAt: true },
  { host: "kick.com", icon: "streamline-logos:kick-logo-logo-block", useAt: true },
  { host: "threads.com", icon: "bi:threads-fill", useAt: true },
  { host: "itch.io", icon: "simple-icons:itchdotio", useAt: false },
  { host: "bsky.app", icon: "logos:bluesky", useAt: true },
  { host: "deviantart.com", icon: "logos:deviantart-icon", useAt: true },
  { host: "roblox.com", icon: "skill-icons:robloxstudio", useAt: true },
  { host: "xbox.com", icon: "streamline-logos:xbox-live-logo-block", useAt: true },
  { host: "steamcommunity.com", icon: "streamline-logos:steam-logo-block", useAt: true },
  { host: "medium.com", icon: "basil:medium-solid", useAt: true },
  { host: "ko-fi.com", icon: "cib:ko-fi", useAt: false },
  { host: "tumblr.com", icon: "brandico:tumblr-rect", useAt: true },
  { host: "pinterest.com", icon: "logos:pinterest", useAt: true },
  { host: "reddit.com", icon: "logos:reddit-icon", useAt: true },
  { host: "twitch.tv", icon: "logos:twitch", useAt: true },
  { host: "t.me", icon: "logos:telegram", useAt: true },
  { host: "facebook.com", icon: "logos:facebook", useAt: true },
  { host: "youtube.com", icon: "logos:youtube-icon", useAt: true },
  { host: "tiktok.com", icon: "logos:tiktok-icon", useAt: true },
  { host: "yahoo.com", icon: "streamline-logos:yahoo-logo-block", useAt: false },
  { host: "outlook.com", icon: "vscode-icons:file-type-outlook", useAt: false },
  { host: "proton.me", icon: "streamline-logos:protonmail-logo-2-block", useAt: false },
  { host: "gmail.com", icon: "skill-icons:gmail-light", useAt: false },
  { host: "twitter.com", icon: "skill-icons:twitter", useAt: true },
  { host: "x.com", icon: "skill-icons:twitter", useAt: true },
  { host: "discord.com", icon: "skill-icons:discord", useAt: false },
  { host: "github.io", icon: "skill-icons:github-light", useAt: true },
  { host: "mastodon.social", icon: "skill-icons:mastodon-light", useAt: true },
  { host: "instagram.com", icon: "skill-icons:instagram", useAt: true },
  { host: "choxypop.com", icon: "lucide:globe", useAt: false }
];

// Lista exacta de perfiles oficiales
export const officialLinks = [
  {
    username: "@choxypop.oficial",
    pattern: /^(https?:\/\/)?(www\.)?facebook\.com\/choxypop.oficial(\/.*)?$/i
  },
  {
    username: "@choxypop",
    pattern: /^(https?:\/\/)?(www\.)?instagram\.com\/choxypop(\/.*)?$/i 
  },
  {
    username: "@choxypop",
    pattern: /^(https?:\/\/)?(www\.)?(x\.com|twitter\.com)\/choxypop(\/.*)?$/i
  },
  {
    username: "choxypop.itch.io",
    pattern: /^(https?:\/\/)?choxypop\.itch\.io(\/.*)?$/i
  }
];