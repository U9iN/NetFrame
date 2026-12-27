#!/bin/sh
# Standalone installer for luci-theme-netframe (NetFrame)
# Usage (local checkout):  sh install.sh
# Usage (one-liner):       wget -qO- https://raw.githubusercontent.com/U9iN/luci-theme-netframe/main/install.sh | sh
set -eu

THEME_SLUG="netframe"
THEME_LABEL="NetFrame"
REPO_URL="https://github.com/U9iN/luci-theme-${THEME_SLUG}/archive/refs/heads/main.tar.gz"
SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" 2>/dev/null && pwd || pwd)"
TMP_DIR=""
trap '[ -n "$TMP_DIR" ] && rm -rf "$TMP_DIR"' EXIT INT TERM

if [ -d "${SCRIPT_DIR}/htdocs/luci-static/${THEME_SLUG}" ] && [ -d "${SCRIPT_DIR}/ucode/template/themes/${THEME_SLUG}" ]; then
    SRC_DIR="$SCRIPT_DIR"
else
    TMP_DIR="/tmp/luci-theme-${THEME_SLUG}-install-$$"
    mkdir -p "$TMP_DIR"
    echo "Downloading ${THEME_LABEL} from GitHub..."
    if command -v curl >/dev/null 2>&1; then
        curl -fsSL "$REPO_URL" -o "$TMP_DIR/repo.tar.gz"
    elif command -v uclient-fetch >/dev/null 2>&1; then
        uclient-fetch -qO "$TMP_DIR/repo.tar.gz" "$REPO_URL"
    else
        wget -qO "$TMP_DIR/repo.tar.gz" "$REPO_URL"
    fi
    tar -xzf "$TMP_DIR/repo.tar.gz" -C "$TMP_DIR"
    SRC_DIR="$(find "$TMP_DIR" -maxdepth 1 -type d -name "luci-theme-${THEME_SLUG}*" | head -n 1)"
fi

if [ -z "$SRC_DIR" ] || [ ! -d "$SRC_DIR/htdocs/luci-static/${THEME_SLUG}" ]; then
    echo "Error: theme files not found." >&2
    exit 1
fi

echo "Installing ${THEME_LABEL} (luci-theme-${THEME_SLUG})..."
mkdir -p     "/www/luci-static/${THEME_SLUG}"     "/www/luci-static/resources/view/${THEME_SLUG}"     "/usr/share/ucode/luci/template/themes/${THEME_SLUG}"     "/usr/share/luci/menu.d"     "/usr/share/rpcd/acl.d"     "/etc/config"

cp -a "$SRC_DIR/htdocs/luci-static/${THEME_SLUG}/." "/www/luci-static/${THEME_SLUG}/"
cp -a "$SRC_DIR/ucode/template/themes/${THEME_SLUG}/." "/usr/share/ucode/luci/template/themes/${THEME_SLUG}/"
cp -p "$SRC_DIR/htdocs/luci-static/resources/view/${THEME_SLUG}/settings.js" "/www/luci-static/resources/view/${THEME_SLUG}/settings.js"
for f in menu-${THEME_SLUG}.js router-${THEME_SLUG}.js; do
    [ -f "$SRC_DIR/htdocs/luci-static/resources/$f" ] && cp -p "$SRC_DIR/htdocs/luci-static/resources/$f" "/www/luci-static/resources/$f"
done
cp -p "$SRC_DIR/root/usr/share/luci/menu.d/luci-theme-${THEME_SLUG}.json" "/usr/share/luci/menu.d/"
cp -p "$SRC_DIR/root/usr/share/rpcd/acl.d/luci-theme-${THEME_SLUG}.json" "/usr/share/rpcd/acl.d/"

if [ ! -f "/etc/config/${THEME_SLUG}" ]; then
    cp -p "$SRC_DIR/root/etc/config/${THEME_SLUG}" "/etc/config/${THEME_SLUG}"
fi

uci set "luci.themes.${THEME_LABEL}=/luci-static/${THEME_SLUG}"
uci set "luci.main.mediaurlbase=/luci-static/${THEME_SLUG}"
uci commit luci

/etc/init.d/rpcd reload 2>/dev/null || true
rm -rf /tmp/luci-indexcache* /tmp/luci-modulecache 2>/dev/null || true

echo "${THEME_LABEL} installed and activated! Hard-refresh LuCI (Ctrl+Shift+R)."
