# LeSSDeck

LeSSDeck turns an old Android phone into a desk panel for your computer: PC stats, news, AI coding sessions, music and touch
controls, over USB or Wi-Fi. It is a fork of [PhoneBox](https://github.com/ersinkoc/phonebox) by
[Ersin KOÇ](https://github.com/ersinkoc), released under the same MIT license. The agent, the phone protocol and almost all of
the widgets are his work. This fork adds a Windows 11 look to the panel, a redesigned settings dashboard, and a handful of
widgets and behaviors listed below.

Based on PhoneBox 0.10.13. The version number of this fork is 0.1.0.

## What it looks like

All captures use demo data (a made-up calendar, Paris weather, public news feeds).

| Home | News |
| --- | --- |
| ![Home](docs/lessdeck/phone-home.png) | ![News](docs/lessdeck/phone-news.png) |
| **System** | **AI summary** |
| ![System](docs/lessdeck/phone-system.png) | ![AI summary](docs/lessdeck/phone-sessions.png) |

The settings dashboard, opened at `http://127.0.0.1:8765/` on the computer running the agent:

![Overview](docs/lessdeck/dashboard-overview.png)

| Pages | Shortcuts |
| --- | --- |
| ![Pages](docs/lessdeck/dashboard-pages.png) | ![Shortcuts](docs/lessdeck/dashboard-shortcuts.png) |

## What this fork changes

### The panel (phone)

- **Fluent theme.** Acrylic cards over the wallpaper, Segoe-like type (Selawik), a taskbar-style page bar with one icon per
  page and a blue marker under the open one. Off the home page the taskbar shows the weather on its left and the time and
  date on its right, as Windows 11 does.
- **News page.** RSS feeds as a 3 by 2 grid of photo cards. Feeds are read every 9 minutes, only while a page shows the
  News widget. A tap opens the article in the computer's default browser (option "Open articles on the PC"). The agent
  fetches the pictures itself, through `/api/feeds/image/{id}`, so the phone never contacts the news sites.
- **System page.** Live area charts for processor, graphics and memory, drawn like the Windows file-copy graph: a tinted
  panel, a bar along the bottom up to the live point, a ringed dot and its value.
- **AI sessions summary.** New `aihero` widget: sessions working, open and waiting, with one segment per session.
- **Now playing.** The media widget follows Windows' Now Playing screen: the cover on a field of its own color, title
  under it, position bar with both times, and a dark transport bar with Fluent icons. It follows the most recent source
  the computer reports (YouTube in a browser, a streaming site, a music app).
- **Crypto and weather.** The crypto list slides from one page of coins to the next. The weather icon pops in when it
  changes. The weather widget uses the city set in Settings.
- **Standby.** In night mode the screen shows the chosen wallpaper, darkened, with a readable clock and date, instead of
  a black screen with a barely visible clock. The night brightness is yours to set (Settings › Night mode).
- **Carousel.** The existing page rotation works with the new pages (a list of pages and one delay).
- **Calendar.** A private iCal address works as a calendar source (Settings › Calendars).

### The agent (computer)

- **Wi-Fi without a cable.** With "Phone to use" set to the phone's `address:port`, the agent reconnects adb every 20 seconds
  when the link drops. If the phone restarted and is plugged in by cable, the agent reopens the phone's TCP port first.
  Setup is in the next section.
- **Feeds.** Cryptoast and any other feed can be added in Settings; pictures are served to the panel by the agent.
- **Update review instead of auto-update.** The agent still checks `ersinkoc/phonebox` every 6 hours. A newer release shows
  as a card in the dashboard with its changelog, and nothing is installed (`/api/update/apply` answers 409). See
  [docs/UPSTREAM.md](docs/UPSTREAM.md) for how to merge it by hand.

### The settings dashboard

The whole settings page was redesigned in a light, card-based style: a flat 232 px sidebar, an Overview with live data
(widgets on display, connected phones, pending approvals, CPU activity, launcher pages, recent activity), pill buttons, a
white-to-pale-blue background, and the same system on every screen (Pages, Shortcuts, Rules, Webhooks, General, Advanced).
It is the same `settings.html`, served by the same agent, with the same features.

### Names

User-visible text says LeSSDeck: the panel, the dashboard, the tray menu, error boxes and the help texts in every interface language.
Internal names stay as they are so that upgrades and the upstream merge stay simple: the Android package
`net.oxog.phonebox.deskpanel`, `PhoneBoxAgent.exe`, the `%APPDATA%\PhoneBox` folder and the `X-PhoneBox-*` headers.

## Using it over Wi-Fi

You need a phone on Android 5 or later, on the same network as the computer, with USB debugging on. Android 11 and later can
use Wireless debugging (Settings › Phone connection › Wi-Fi ADB pairs it with a code). On older versions:

```powershell
adb tcpip 5555                      # once, with the cable plugged in
adb connect 192.168.1.27:5555       # your phone's address; keep it fixed in your router
```

Then, in Settings › Phone connection, choose that `address:port` as the phone to use. Unplug the cable. After a phone
restart, plug it in once: the agent reopens port 5555 by itself if the address matches.

## Build

The same as PhoneBox, see [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md):

```powershell
# agent (Windows)
dotnet publish agent/PhoneBox.Agent -c Release -f net10.0-windows10.0.19041.0 -r win-x64 --self-contained true -p:PublishSingleFile=true
# phone app
cd android; ./gradlew.bat assembleRelease
```

The agent's test suite passes (5,369 tests). The page-bar logos of Windows apps (Edge, Terminal, Task Manager...) are not in
this repository because they are Microsoft trademarks: without them each page shows its emoji. To get the full look, add your
own PNGs as described in [the wx folder](android/app/src/main/assets/www/wx/README.md).

## Credits and license

- **PhoneBox** by Ersin KOÇ, MIT: [github.com/ersinkoc/phonebox](https://github.com/ersinkoc/phonebox). The original README
  is kept in [docs/README.phonebox.md](docs/README.phonebox.md). The license in [LICENSE](LICENSE) is unchanged and applies
  to this fork. Please report problems that are not specific to this fork upstream.
- **Fluent Emoji** (3D weather pictures) and **Fluent UI System Icons** (media buttons), Microsoft, MIT.
- **Selawik** font, Microsoft, SIL Open Font License.
- Visual direction taken from two design concepts, "Windows 12 - Imagined" on Behance and the Scarlet dashboard. No
  assets from either are used.

See [NOTICE.md](NOTICE.md).

## En français

LeSSDeck est un fork de PhoneBox (Ersin KOÇ, licence MIT) qui transforme un vieux téléphone Android en panneau de bureau :
statistiques du PC, actualités, sessions IA, musique et commandes tactiles, en USB ou en Wi-Fi. Ce fork ajoute un thème
Windows 11 au panneau, un tableau de bord de réglages entièrement redessiné, un lecteur « Lecture en cours », des pages
Actualités et Système, et une reconnexion Wi-Fi automatique. Les textes visibles disent LeSSDeck, les noms internes
(paquet Android, `PhoneBoxAgent.exe`) restent ceux de PhoneBox.
