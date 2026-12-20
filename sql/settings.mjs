/**
 *
 *	@Project: @cldmv/digby-ext-dnssec
 *	@Filename: sql/settings.mjs
 *	@Date: 2026-10-31T21:58:57-07:00 (1793509137)
 *	@Author: Nate Corcoran <CLDMV>
 *	@Email: <Shinrai@users.noreply.github.com>
 *	-----
 *	@Last modified by: Nate Corcoran <CLDMV> (Shinrai@users.noreply.github.com)
 *	@Last modified time: 2026-12-20T15:08:50-08:00 (1797808130)
 *	-----
 *	@Copyright: Copyright (c) 2013-2026 Catalyzed Motivation Inc. All rights reserved.
 *
 */

/**
 * Settings schema for @cldmv/digby-ext-dnssec. The canonical declaration of every
 * user-controllable + cross-extension-readable setting this extension
 * exposes. Read by the slothlet leaves at src/api/dnssec/settings/*.mjs
 * (which wrap protectedGet/Set/List) and by the host's settings UI.
 *
 * Access policies per key:
 *   omitted / "public"   — any caller reads + writes (default)
 *   "readable"           — any caller reads, only the owner writes
 *   "private"            — only the owner reads + writes
 *   { read, write }      — per-axis booleans or allowlists
 *
 * Defaults live HERE — not as DB rows. A never-set setting returns its
 * declared default at read time. Resetting deletes the row; next read
 * returns the default again.
 *
 * Mirror each entry into manifest.contributes.settings (the VIEW leaf,
 * src/view/dnssec/dnssec.mjs) for back-compat with the legacy
 * settings-pages UI until it switches to reading from the slothlet leaves.
 */

export const settings = {
	// Example — replace with your own settings.
	//
	// theme: {
	// 	type: "enum",
	// 	values: ["light", "dark", "auto"],
	// 	default: "auto",
	// 	label:       { i18nKey: "dnssec.settings.theme.label" },
	// 	description: { i18nKey: "dnssec.settings.theme.description" },
	// 	category: "appearance"
	// }
};
