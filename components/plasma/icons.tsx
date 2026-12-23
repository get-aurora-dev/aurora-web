/**
 * Real icon assets, served from /public/icons:
 * - kde/      KDE Breeze icons (LGPL, from KDE/breeze-icons), symbolic ones
 *             recoloured for Breeze Dark
 * - apps/     Firefox (Mozilla, via Commons) and Bazaar (kolunmi/bazaar)
 * - flathub/  App icons from the Flathub API
 */
export const icons = {
  kde: {
    launcher: "/aurora-logo-white.svg",
    dolphin: "/icons/kde/apps/dolphin.svg",
    konsole: "/icons/kde/utilities-terminal.svg",
    settings: "/icons/kde/systemsettings.svg",
    help: "/icons/kde/help-browser.svg",
    find: "/icons/kde/edit-find.svg",
    reboot: "/icons/kde/system-reboot.svg",
    peek: "/icons/kde/user-desktop.svg",
    arrowUp: "/icons/kde/arrow-up.svg",
    tray: [
      "/icons/kde/notification-inactive.svg",
      "/icons/kde/cloudstatus.svg",
      "/icons/kde/klipper-symbolic.svg",
      "/icons/kde/media-playback-playing.svg",
      "/icons/kde/audio-volume-high.svg",
      "/icons/kde/bluetooth-active.svg",
      "/icons/kde/brightness-high.svg",
      "/icons/kde/kdeconnect-tray.svg",
    ],
    // Tray entries with popups of their own.
    network: "/icons/kde/network-wireless-connected-100.svg",
    battery: "/icons/kde/battery-100.svg",
    popup: {
      back: "/icons/kde/go-previous.svg",
      menu: "/icons/kde/application-menu.svg",
      configure: "/icons/kde/configure.svg",
      pin: "/icons/kde/window-pin.svg",
      expand: "/icons/kde/arrow-down.svg",
    },
    power: {
      profile: "/icons/kde/speedometer.svg",
      powersave: "/icons/kde/battery-profile-powersave.svg",
      performance: "/icons/kde/battery-profile-performance.svg",
      inhibited: "/icons/kde/system-suspend-inhibited.svg",
      laptop: "/icons/kde/computer-laptop.svg",
    },
    kickoff: {
      favorites: "/icons/kde/kickoff/bookmarks.svg",
      all: "/icons/kde/kickoff/all.svg",
      development: "/icons/kde/kickoff/development.svg",
      education: "/icons/kde/kickoff/education.svg",
      games: "/icons/kde/kickoff/games.svg",
      graphics: "/icons/kde/kickoff/graphics.svg",
      help: "/icons/kde/kickoff/help.svg",
      internet: "/icons/kde/kickoff/internet.svg",
      multimedia: "/icons/kde/kickoff/multimedia.svg",
      office: "/icons/kde/kickoff/office.svg",
      science: "/icons/kde/kickoff/science.svg",
      system: "/icons/kde/kickoff/system.svg",
      utilities: "/icons/kde/kickoff/utilities.svg",
      places: "/icons/kde/kickoff/compass.svg",
      computer: "/icons/kde/kickoff/computer.svg",
      history: "/icons/kde/kickoff/view-history.svg",
      frequent: "/icons/kde/kickoff/document-open-recent.svg",
      sleep: "/icons/kde/kickoff/system-suspend.svg",
      shutdown: "/icons/kde/kickoff/system-shutdown.svg",
      session: "/icons/kde/kickoff/system-log-out.svg",
      user: "/icons/kde/kickoff/user-identity.svg",
    },
    places: {
      home: "/icons/kde/places/user-home.svg",
      desktop: "/icons/kde/places/user-desktop.svg",
      documents: "/icons/kde/places/folder-documents.svg",
      downloads: "/icons/kde/places/folder-download.svg",
      music: "/icons/kde/places/folder-music.svg",
      pictures: "/icons/kde/places/folder-pictures.svg",
      videos: "/icons/kde/places/folder-videos.svg",
      trash: "/icons/kde/places/user-trash.svg",
      folder: "/icons/kde/places/folder.svg",
      public: "/icons/kde/places/folder-publicshare.svg",
      templates: "/icons/kde/places/folder-templates.svg",
    },
    actions: {
      back: "/icons/kde/actions/go-previous.svg",
      forward: "/icons/kde/actions/go-next.svg",
      down: "/icons/kde/actions/go-down.svg",
      iconView: "/icons/kde/actions/view-list-icons.svg",
      split: "/icons/kde/actions/view-split-left-right.svg",
      search: "/icons/kde/actions/edit-find.svg",
      menu: "/icons/kde/actions/application-menu.svg",
      newTab: "/icons/kde/actions/tab-new.svg",
      copy: "/icons/kde/actions/edit-copy.svg",
      paste: "/icons/kde/actions/edit-paste.svg",
      check: "/icons/kde/actions/checkmark.svg",
    },
    // Dolphin's sidebar.
    symbolic: {
      home: "/icons/kde/places/symbolic/user-home.svg",
      desktop: "/icons/kde/places/symbolic/user-desktop.svg",
      documents: "/icons/kde/places/symbolic/folder-documents.svg",
      downloads: "/icons/kde/places/symbolic/folder-download.svg",
      music: "/icons/kde/places/symbolic/folder-music.svg",
      pictures: "/icons/kde/places/symbolic/folder-pictures.svg",
      videos: "/icons/kde/places/symbolic/folder-videos.svg",
      trash: "/icons/kde/places/symbolic/user-trash.svg",
    },
    apps: {
      ark: "/icons/kde/apps/ark.svg",
      elisa: "/icons/kde/apps/elisa.svg",
      filelight: "/icons/kde/apps/filelight.svg",
      gwenview: "/icons/kde/apps/gwenview.svg",
      kalzium: "/icons/kde/apps/kalzium.svg",
      kate: "/icons/kde/apps/kate.svg",
      kcalc: "/icons/kde/apps/kcalc.svg",
      kdeconnect: "/icons/kde/apps/kdeconnect.svg",
      kdenlive: "/icons/kde/apps/kdenlive.svg",
      kmahjongg: "/icons/kde/apps/kmahjongg.webp",
      kpat: "/icons/kde/apps/kpat.svg",
      kstars: "/icons/kde/apps/kstars.webp",
      okular: "/icons/kde/apps/okular.webp",
      partitionmanager: "/icons/kde/apps/partitionmanager.svg",
      spectacle: "/icons/kde/apps/spectacle.svg",
    },
    net: {
      wifi: "/icons/kde/network-wireless-on.svg",
      flightmode: "/icons/kde/network-flightmode-off.svg",
      hotspot: "/icons/kde/network-wireless-hotspot.svg",
      qr: "/icons/kde/view-barcode-qr.svg",
      wired: "/icons/kde/network-wired-activated.svg",
      wifi100: "/icons/kde/network-wireless-100-locked.svg",
      wifi60: "/icons/kde/network-wireless-60-locked.svg",
      wifi40: "/icons/kde/network-wireless-40.svg",
      connect: "/icons/kde/network-connect.svg",
      disconnect: "/icons/kde/network-disconnect.svg",
    },
  },
  apps: {
    firefox: "/icons/apps/firefox.svg",
    bazaar: "/icons/apps/bazaar.svg",
  },
  flathub: {
    steam: "/icons/flathub/com.valvesoftware.Steam.webp",
    gimp: "/icons/flathub/org.gimp.GIMP.webp",
    spotify: "/icons/flathub/com.spotify.Client.webp",
    obs: "/icons/flathub/com.obsproject.Studio.webp",
    blender: "/icons/flathub/org.blender.Blender.webp",
    libreoffice: "/icons/flathub/org.libreoffice.LibreOffice.webp",
  },
} as const

export function Icon({
  src,
  className,
  alt = "",
}: {
  src: string
  className?: string
  alt?: string
}) {
  return <img src={src} alt={alt} className={className} draggable={false} />
}
