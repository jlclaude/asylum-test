import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";
import "./styles/application-background.css";

function ApplicationBackground() {
  const artworkTiles = Array.from({ length: 24 }, (_, index) => (
    <img
      alt=""
      draggable={false}
      key={index}
      src="/images/asylum-iron-crest.png"
    />
  ));

  return (
    <div className="application-background" aria-hidden="true">
      <div className="application-background__side application-background__side--left">
        {artworkTiles}
      </div>
      <div className="application-background__side application-background__side--right">
        {artworkTiles}
      </div>
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const isBroadcastMode = pathname.split("/").some((part) => part === "broadcast");

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="preconnect" href="https://cdn.shopify.com/" />
        <link
          rel="stylesheet"
          href="https://cdn.shopify.com/static/fonts/inter/v4/styles.css"
        />
        <Meta />
        <Links />
      </head>
      <body>
        {!isBroadcastMode ? <ApplicationBackground /> : null}
        <div className={isBroadcastMode ? undefined : "application-surface"}>
          <Outlet />
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
