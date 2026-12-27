#!/bin/sh
# Clean uninstaller for luci-theme-netframe (NetFrame)
set -eu

THEME_SLUG="netframe"
THEME_LABEL="NetFrame"

echo "Removing ${THEME_LABEL} (luci-theme-${THEME_SLUG})..."
CUR_MEDIA="$(uci -q get luci.main.mediaurlbase || true)"
if [ "$CUR_MEDIA" = "/luci-static/${THEME_SLUG}" ]; then
    uci set luci.main.mediaurlbase="/luci-static/bootstrap"
fi
uci -q delete "luci.themes.${THEME_LABEL}" || true
uci commit luci

rm -rf "/www/luci-static/${THEME_SLUG}"        "/usr/share/ucode/luci/template/themes/${THEME_SLUG}"        "/www/luci-static/resources/view/${THEME_SLUG}"
rm -f "/usr/share/luci/menu.d/luci-theme-${THEME_SLUG}.json"       "/usr/share/rpcd/acl.d/luci-theme-${THEME_SLUG}.json"       "/etc/config/${THEME_SLUG}"       "/www/luci-static/resources/menu-${THEME_SLUG}.js"       "/www/luci-static/resources/router-${THEME_SLUG}.js"

/etc/init.d/rpcd reload 2>/dev/null || true
rm -rf /tmp/luci-indexcache* /tmp/luci-modulecache 2>/dev/null || true

echo "${THEME_LABEL} removed. Hard-refresh LuCI (Ctrl+Shift+R)."
