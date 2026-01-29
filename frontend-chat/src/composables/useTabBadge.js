import { computed, onMounted, onUnmounted, watch } from "vue";
import { notificationStore } from "../store/notificationStore";

const getUnreadCount = () => {
  return Object.values(notificationStore.items).reduce(
    (acc, item) => acc + (item?.count || 0),
    0
  );
};

const findFaviconLink = () => {
  /** @type {HTMLLinkElement|null} */
  const link = document.querySelector('link[rel~="icon"]');
  return link;
};

const loadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

const renderBadgedFavicon = async (faviconHref, count) => {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  try {
    const img = await loadImage(faviconHref);
    ctx.drawImage(img, 0, 0, size, size);
  } catch {
    // Si falla cargar el favicon (CORS), devolvemos null y solo actualizamos title.
    return null;
  }

  const badgeText = count > 99 ? "99+" : String(count);

  // Badge
  const r = 16;
  const cx = size - r;
  const cy = r;

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "#e11d48";
  ctx.fill();

  ctx.lineWidth = 3;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 18px system-ui, -apple-system";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(badgeText, cx, cy + 1);

  return canvas.toDataURL("image/png");
};

export const useTabBadge = () => {
  const unreadCount = computed(() => getUnreadCount());

  let baseTitle = null;
  let baseFaviconHref = null;
  let updating = false;

  const apply = async () => {
    if (typeof document === "undefined") return;
    if (updating) return;
    updating = true;

    try {
      const count = unreadCount.value;

      if (baseTitle == null) baseTitle = document.title;

      if (count > 0) {
        document.title = `(${count}) ${baseTitle}`;
      } else {
        document.title = baseTitle;
      }

      const link = findFaviconLink();
      if (!link) return;

      if (baseFaviconHref == null) baseFaviconHref = link.href;

      if (count <= 0) {
        link.href = baseFaviconHref;
        return;
      }

      const badged = await renderBadgedFavicon(baseFaviconHref, count);
      if (badged) {
        link.href = badged;
      }
    } finally {
      updating = false;
    }
  };

  onMounted(() => {
    apply();
  });

  const stop = watch(
    () => unreadCount.value,
    () => {
      apply();
    }
  );

  onUnmounted(() => {
    stop();
    if (typeof document === "undefined") return;

    if (baseTitle != null) {
      document.title = baseTitle;
    }

    const link = findFaviconLink();
    if (link && baseFaviconHref != null) {
      link.href = baseFaviconHref;
    }
  });

  return {
    unreadCount,
  };
};
