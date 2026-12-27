# SPDX-License-Identifier: Apache-2.0
# Copyright (C) 2026 U9iN

include $(TOPDIR)/rules.mk

LUCI_TITLE:=NetFrame Theme for LuCI
LUCI_DEPENDS:=+luci-base

PKG_NAME:=luci-theme-netframe
PKG_VERSION:=2.0.0
PKG_RELEASE:=1
PKG_LICENSE:=Apache-2.0
PKG_MAINTAINER:=U9iN <https://github.com/U9iN>

include ../../luci.mk

# call BuildPackage - OpenWrt buildroot signature
