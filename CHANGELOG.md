# Changelog

## v2.2.2 – 2026-12-15
- **Cassette deck cleaned up:**
  - Fixed margins on phones: the meter and the door no longer stick out on the right, and long titles and model texts are shortened instead of widening the card.
  - The piano keys are in two rows (EJECT · PLAY · PAUSE / REW · STOP · F.F). REC is removed.
  - COUNTER, RESET and MEMORY are removed. EJECT still opens the playlists.
  - The keys, power, flat buttons and SPEAKERS buttons have polished metal caps.
  - Tighter spacing, and one label per button (RANDOM, MUTING, input name). RANDOM is hidden entirely when it isn't available.

## v2.2.1 – 2026-12-14
- **Cassette deck redesigned** after an early-80s silver front-loading deck:
  - a door with a series name (`series`), a grey tinted window, a dark cassette with white hubs and a warm lamp, and a plate with screws,
  - cream key slots with sliding grey keys,
  - an orange fluorescent LEFT/RIGHT meter with the scale -20 … 8+ (on narrow cards at the top, above the cassette),
  - MEMORY with OFF/ON and a REC lamp,
  - DOLBY NR, REC MUTE and INPUT SELECTOR buttons,
  - a TAPE knob for input (Streamer / Sonos / Radio) and a LEVEL knob for volume,
  - POWER OFF/ON, PHONES and MIC jacks, and a METAL badge.

## v2.2.0 – 2026-12-14
- **Cassette deck design** (`style: cassette`), modelled on an early-80s silver front-loading deck:
  - a door with a series name, a grey tinted window, a dark cassette with white reel hubs, a warm lamp, and a plate with screws, brand and model,
  - cream key slots with grey keys that slide down when pressed (PLAY and PAUSE stay down),
  - EJECT and MEMORY open the playlists, sources and stations list,
  - a mechanical counter with RESET, and an orange fluorescent LEFT/RIGHT level meter with the scale -20 … 8+,
  - DOLBY NR, REC MUTE and INPUT SELECTOR buttons for random, muting and the next input,
  - a TAPE knob as the input selector (Streamer / Sonos / Radio) and a LEVEL knob for volume,
  - a TAPE RUN lamp, POWER with OFF/ON, PHONES and MIC jacks, a METAL badge, and the SPEAKERS buttons.

  It works in standard, compact and micro layouts. On narrow cards the level meter sits at the top, above the cassette. New option `series`.

## v2.1.0 – 2026-12-14
- **Fix: the FUNCTION and SOURCE knobs could point between positions.** If the player reported a state the knob has no position for (for example shuffle on a WiiM that can't set shuffle), the pointer ended up beside the first position. FUNCTION now points at NORMAL in that case. SOURCE adds the playing source (for example *Network*) as a position when it is missing from the player's source list.
- **Playlists via Music Assistant.** The card finds the Music Assistant player for the streamer or Sonos room (same device or same name) and adds **Playlists** and **Music library** to ☰ PLAYLISTS. Items are played through Music Assistant on that speaker. Options: `ma_entity`, `ma_entities`, `music_assistant: false`.
- **Fix: knobs out of line on narrow cards.** The knob row is now a two-column grid, with INPUT and VOLUME on the first row and SOURCE and FUNCTION on the second, centred under each other.
- Items browsed on another player (for example Music Assistant) are played on that player.

## v2.0.1 – 2026-12-03
- **Fix: analog VU meters were uneven between L and R.** L followed the bass bands and R the treble bands of the simulated spectrum. Both channels now follow the same programme level, with a small, slowly wandering stereo difference, fast attack and slow release.

## v2.0.0 – 2026-12-02
### New
- **Analog design** (`style: analog`), inspired by early-80s silver hi-fi stacks. It has no digital display:
  - a radio dial with a glowing needle, signal LEDs and TUNED / FM STEREO lamps,
  - LED VU meters (L/R) and FUNCTION lamps,
  - a handwritten tape label for title and artist,
  - a mechanical tape counter.
- **SPEAKERS buttons (A, B, C …) with grouping** in all inputs, using `media_player.join`/`unjoin`. The green LED shows the main speaker and the red LEDs show joined speakers. New options `streamer_speakers`, `sonos_speakers` and `tuner_speakers`.
- **VOLUME next to INPUT** in the knob row: the first row on narrow cards, and at the right on wide cards like an amplifier.

### Changed (breaking)
- The **INPUT knob is now STREAMER, SONOS and TUNER**. The separate SPOTIFY input is removed: Spotify on your streamer shows on the STREAMER input, and Spotify playlists are under ☰ PLAYLISTS → Spotify.
- Without `entity`, the card picks a **streamer** (WiiM/LinkPlay, then Cast …) instead of the Spotify account.
- **REPEAT** is removed from the FUNCTION knob (NORMAL / RANDOM / MUTING).
- **MEMORY is renamed ☰ PLAYLISTS** (Input source / Playlists). Its menus are now *Input source*, *Spotify* and *Library*.
- The Sonos room knob and the Spotify SPEAKERS knob are replaced by the SPEAKERS buttons. The SOURCE knob remains for the streamer's inputs.
- New option `streamer_label`.

## v1.8.1 – 2026-12-01
- **Playlists hidden while the Spotify integration is broken.** The card checks in the background that the Spotify integration can browse your library (root and playlists). If not, for example after Spotify's 2026 API changes, the Spotify menu, the Spotify media library and the playlist presets are hidden, and Memory scan shows "Spotify library unavailable". The check runs again every 15 minutes, and everything comes back by itself when it works. Option `spotify_browse: auto | on | off`.
- Memory scan shows the error message when browsing fails.

## v1.8.0 – 2026-12-01
- **Zero-config.** `entity` is optional. The Spotify integration is used as the main player if present, otherwise a Sonos room or any player.
- **Sonos found automatically.** Every Sonos room is added as a SONOS input unless `sonos_entity` is set. Use `sonos_entity: false` to turn it off.
- **Radio speaker picker.** Without `radio_entity`, the card asks which speaker to use the first time you play radio (a VFD list with the TUNING knob) and remembers the choice. You can change it in ☰ MEMORY → *Radio speaker*.
- **Spotify and the speaker are separate inputs.** When the main entity is a speaker (WiiM/LinkPlay, Cast …) and a Spotify integration player exists, the INPUT knob gets **SPOTIFY**, which controls the Spotify account and plays on the speaker via Spotify Connect, plus a position named after the speaker, which controls the speaker and its SOURCE knob. New option `device_label` and an AUX indicator.
- **Spotcast support.** If Spotcast is installed, playlists are started with `spotcast.play_media` (v5) or `spotcast.start` (legacy) when the Spotify integration can't see the speaker. Options: `spotcast_entity`, `spotcast: false`.

## v1.7.0 – 2026-12-01
- **Spotify playlists with any main player.** The card finds the Spotify integration by itself (or uses `spotify_entity`) and adds **Spotify** to Memory scan. Picking a playlist moves Spotify to the speaker via Spotify Connect, matched by name against Spotify's device list, and starts it. Spotify-URI presets work the same way.
- `spotify_speaker` can now be a `media_player` entity (matched by its name) and is chosen with an entity picker in the editor. The main entity is labelled "Main player" in the editor.
- **Fix: "does not support action media_play" errors with Spotify.** When Spotify has no active device, the Spotify integration only supports *select source*. The card now checks `supported_features` before every command, so unsupported commands are never sent and the HA log stays clean. Play, next and so on instead wake Spotify on the default speaker (`spotify_speaker`, or the last one chosen on the SPEAKERS knob), refresh the entity right away (`homeassistant.update_entity`), wait until play is possible and then run the command. If nothing can be woken, the display shows `NO ACTIVE DEVICE` or `SPEAKER ASLEEP`.

## v1.6.0 – 2026-12-01
- **Default Spotify speaker.** `spotify_speaker: <name>` moves Spotify playback to that Spotify Connect speaker (for example a LinkPlay/WiiM) before PLAY, presets or Memory scan start music. If the speaker isn't available, the display shows `NO SPEAKER`.
- **Fix: Sveriges Radio streams.** The retired `http-live.sr.se` streams are replaced with the official `live1.sr.se` streams, using SR's new channel names (for example `p4sth`). New option `sr_quality` (`aac-128` default, `aac-320`, `mp3-96`, `aac-32`). Memory scan also lists P4 Plus, P6, Ekot sänder direkt, P3 Din gata, Sameradion, SR Finska and Radioapans knattekanal.
- **Micro card.** `layout: micro` shows only the VFD display. Tap toggles play/pause with a brief color flash. Press and hold (about 0.5 s) opens the full receiver in a popup (`popup_layout: standard | compact`). Close it with ✕, Esc or a click outside.

## v1.5.2 – 2026-12-01
- **Memory scan shows only audio.** Images, AI-generated images, cameras, video, uploads and text-to-speech are hidden from the media library. Set `browse_filter: all` to show everything.
- **SOURCE knob.** Players whose source list holds inputs (LinkPlay/WiiM: Wi-Fi, Line-in, Bluetooth, USB DAC …) get a SOURCE knob that selects the input. SPEAKERS is used only for Spotify Connect devices. New option `source_title`.
- **PLAY from stop.** When the player is idle with nothing queued, PLAY starts the last used preset, or opens Memory scan if there are no presets, instead of doing nothing.

## v1.5.1 – 2026-12-01
- **Fix:** controls no longer lock up when a player reports `unknown` or `standby` (seen with LinkPlay). The volume knob is only disabled when the player is `unavailable`.
- **Rejected commands are shown on the display** (`ERR <COMMAND>` plus the reason) instead of failing silently.
- New option `debug: true` shows the entity, state and supported features on the display and logs commands in the console.

## v1.5.0 – 2026-11-30
- **Design width setting.** `width: auto | wide | narrow`. `wide` forces the full-width receiver design in any column, scaled to fit, and `narrow` forces the stacked design.
- **FUNCTION knob.** RANDOM, REPEAT and MUTING moved from buttons to one knob (NORMAL / RANDOM / REPEAT / RPT 1 / MUTING). In tuner mode only NORMAL and MUTING are offered.
- **Compact layout.** `layout: compact` gives about half the height, with INPUT, SPEAKERS, FUNCTION and VOLUME side by side and a smaller display.
- The MEMORY ☰ button now sits last in the preset row.
- **Fix:** RANDOM and REPEAT are hidden in tuner mode, and also for players that don't support shuffle or repeat. MUTING and MEMORY stay.

## v1.3.0 – 2026-11-30
- **Local Swedish radio.** `tuner_source: local` fills the TUNER presets with P1, P2, P3 and the nearest P4 stations (`local_p4_count`, default 3) based on the Home Assistant home location, using the http-live.sr.se streams. Manual `presets` are added after them.
- Memory scan in tuner mode gets a "Sveriges Radio – all channels" list.
- New options: `tuner_source`, `local_p4_count`, `tuner_latitude`, `tuner_longitude`.

## v1.2.0 – 2026-11-30
- **Memory scan popup.** A VFD-style list with a TUNING knob for browsing presets, favorites and the media library (playlists, radio stations). It opens with the new MEMORY ☰ button or a tap on the display.
- **Fix:** the SPEAKERS knob no longer shows playlists or favorites from players whose source list is not speakers. New option `speaker_mode` (`auto` | `source` | `off`).
- **Sonos input.** `sonos_entity` (one room or a list) adds a SONOS position to the INPUT knob. In Sonos mode the preset buttons show the Sonos favorites (or `sonos_presets`), and the SPEAKERS knob picks the room to control.
- New options: `sonos_label`, `sonos_presets`, `sonos_max_favorites`.

## v1.1.0 – 2026-11-30

### New
- **Cassette deck transport keys.** REW, PLAY, FF, STOP and PAUSE are chunky piano keys like on an 80s tape deck. PLAY and PAUSE stay latched down while active, and pressing PAUSE again releases it.
- **`transport_style`** chooses the transport design: `cassette` (default) or `buttons` (the small receiver buttons).
- **INPUT selector knob.** A rotary knob switches between Spotify and the tuner. It replaces the SPOTIFY/TUNER buttons.
- **SPEAKERS selector knob.** A rotary knob picks the Spotify Connect device (`source_list`). It replaces the SPEAKER button. Turn it by dragging, click it to step to the next speaker, or click a label to jump straight to it. The mouse wheel and arrow keys also work.
- **Name settings:** `spotify_label`, `tuner_label`, `input_title`, `speakers_title`, `speaker_labels` (renames speakers) and `speakers` (filters and orders the speakers).
- All new settings are available in the visual editor.

## v1.0.0 – 2026-11-30
- First release: late-80s receiver card with a VFD display, volume knob, Spotify and tuner modes, presets, spectrum analyser and four finishes.
