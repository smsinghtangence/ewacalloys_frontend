// /manifest.webmanifest: name, colours and icon used when the site is saved to a phone's home screen.
export default function manifest() {
  return {
    name: "EWAC Alloys Limited",
    short_name: "EWAC",
    description: "Welding, wear protection and maintenance solutions from EWAC Alloys Limited.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#004c86",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/assets/images/logo-m.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
