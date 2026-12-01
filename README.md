# Vintage Stereo Card

A Home Assistant Lovelace card for **Spotify** and **internet radio**, styled like a late-80s hi-fi receiver. It has a glowing VFD display, a machined volume knob, an input selector and preset buttons with LEDs.

![Black finish with blue display – Spotify](images/technics.png)

## Gallery

### Finishes (`theme`)

| `technics` – black, blue display | `onkyo` – black & gold, amber display |
|---|---|
| ![technics](images/technics.png) | ![onkyo](images/onkyo.png) |
| **`silver` – silver, green display** | **`champagne` – champagne, blue display** |
| ![silver](images/silver.png) | ![champagne](images/champagne.png) |

### Sources

| Tuner – local Sveriges Radio (`tuner_source: local`) | Sonos – favorites as presets, rooms on the knob |
|---|---|
| ![Tuner](images/tuner.png) | ![Sonos](images/sonos.png) |
| **Memory scan – browse playlists with the TUNING knob** | **Standby – clock on the display** |
| ![Memory scan](images/memory-scan.png) | ![Standby](images/standby.png) |

### Layouts (`layout`)

**`standard`** – the full receiver, shown above.

**`compact`** – about half the height, with all knobs in one row:

![Compact](images/compact.png)

**`micro`** – the display only. Tap to play or pause, and hold to open the full receiver in a popup:

![Micro](images/micro.png)

<img src="images/micro-popup.png" alt="Micro card popup" width="600">

### Narrow columns (`width`)

| `width: auto` (stacked) | `layout: compact` | `layout: micro` | `width: wide` (scaled) |
|---|---|---|---|
| <img src="images/narrow.png" width="230"> | <img src="images/compact-narrow.png" width="230"> | <img src="images/micro-narrow.png" width="230"> | <img src="images/width-wide.png" width="230"> |

### Transport (`transport_style`)

| `cassette` (default) – tape-deck piano keys | `buttons` – small receiver buttons |
|---|---|
| ![Cassette keys](images/technics.png) | ![Buttons](images/buttons.png) |

## Features

- **VFD display.** A seven-segment readout shows track time, the FM/AM frequency, or a clock in standby. Title and artist scroll across a dot-matrix line, and status indicators (TUNER, STEREO, RANDOM, REPEAT, MUTING, MEMORY) light up when active.
- **Rotary selector knobs.** An INPUT knob switches between Spotify and the tuner, and a SPEAKERS knob picks the Spotify Connect device (`source_list`). Turn a knob by dragging, click it to step to the next position, or click a label to jump straight to it. The mouse wheel and arrow keys also work.
- **Cassette deck transport.** REW, PLAY, FF, STOP and PAUSE are chunky piano keys like on an 80s tape deck. PLAY and PAUSE stay latched down while active, and pressing PAUSE again releases it. Set `transport_style: buttons` to get the small receiver buttons instead.
- **Memory scan.** The ☰ MEMORY button (last in the preset row), or a tap on the display text, opens a list in the same VFD style with a large TUNING knob. Turn the knob (or use the mouse wheel or arrow keys) to scroll, then press ENTER to play or open a folder, BACK to go up a level and CLOSE to leave. The list shows your presets, the player's favorites/sources and its whole media library (Spotify playlists, Sonos library, radio stations from Radio Browser, and so on).
- **FUNCTION knob.** One rotary knob with the positions NORMAL, RANDOM, REPEAT, RPT 1 and MUTING sets shuffle, repeat and mute. In tuner mode it only offers NORMAL and MUTING, and positions the player doesn't support are left out.
- **Compact layout.** `layout: compact` gives roughly half the height: a smaller display, and the INPUT, SPEAKERS, FUNCTION and VOLUME knobs side by side in one row.
- **Spotify mode.** Play/pause, previous/next, stop, shuffle, repeat and mute. A segmented progress bar shows the position in the track.
- **Sonos mode.** A third position on the INPUT knob controls one or more Sonos rooms. Your Sonos favorites become preset buttons, and the SPEAKERS knob picks which room to control. Transport, volume, shuffle and repeat work as in Spotify mode.
- **Local Swedish radio.** With `tuner_source: local` the TUNER presets fill automatically with P1, P2, P3 and the P4 stations closest to your Home Assistant home location, using Sveriges Radio's official streams on live1.sr.se. Any manual presets are added after them. Memory scan in tuner mode also lists every SR channel.
- **Tuner mode.** Up to 10 station presets. A tuning needle slides across the FM or AM scale, and the ⏮ ⏭ buttons step between stations.
- **Playlist memory.** Optional preset buttons that start Spotify playlists, albums or artists.
- **Volume knob.** Turn it by dragging in a circle, with the mouse wheel, or with the arrow keys.
- **Spectrum analyser.** A decorative analyser with peak hold that moves while music is playing.
- **Four finishes:** `technics` (black with a blue display), `onkyo` (black and gold with an amber display), `silver` and `champagne`.
- **Design width setting.** `width: wide` keeps the full-width receiver look even in a narrow dashboard column.
- **Micro card.** `layout: micro` shows only the display. Tap to play or pause (the display briefly changes color), and press and hold to open the full receiver in a popup with source, volume, presets and everything else.
- **Responsive layout.** The card works in both wide and narrow columns and has a basic visual editor.
- **No dependencies.** It is a single JavaScript file.

## Installation

### HACS (custom repository)
1. In HACS, open the menu (⋮), choose **Custom repositories** and add `https://github.com/fredrikrudin/Vintage-Stereo` with the type **Dashboard**.
2. Install **Vintage Stereo Card**, then reload the browser.

### Manual
1. Copy `vintage-stereo-card.js` to `/config/www/`.
2. Go to **Settings → Dashboards → ⋮ → Resources** and add `/local/vintage-stereo-card.js` with the type **JavaScript module**.

## Configuration

The minimal card needs no options at all:

```yaml
type: custom:vintage-stereo-card
```

- **Spotify:** if the Spotify integration is installed, it becomes the main player.
- **Sonos:** all Sonos rooms are found and added as a SONOS input.
- **Radio:** the first time you play radio, the card asks which speaker to use. Change it later in ☰ MEMORY → *Radio speaker*.

Everything can still be set explicitly:

```yaml
type: custom:vintage-stereo-card
entity: media_player.spotify_fredrik      # Spotify integration
spotify_speaker: WiiM Pro                 # optional: move Spotify to this speaker before playing
radio_entity: media_player.kok            # speaker that plays the radio streams
sonos_entity:                             # optional: adds a SONOS input
  - media_player.vardagsrum
  - media_player.kok_sonos
theme: technics                           # technics | onkyo | silver | champagne
transport_style: cassette                 # cassette | buttons
layout: standard                          # standard | compact | micro
width: auto                               # auto | wide | narrow
brand: Vintage
model: VS-880
spotify_label: Spotify                    # names on the INPUT knob
tuner_label: Radio
speaker_labels:                           # rename speakers on the SPEAKERS knob
  Living Room Speaker: Vardagsrum
  Kitchen Nest Mini: Kök
speakers:                                 # optional: only these speakers, in this order
  - Living Room Speaker
  - Kitchen Nest Mini
tuner_source: manual                      # manual | local (Sveriges Radio near home)
local_p4_count: 3                         # with local: number of nearby P4 stations
presets:                                  # TUNER buttons (max 10, added after local ones)
  - name: P1
    frequency: 90.2                       # optional, positions the needle
    url: https://live1.sr.se/p1-aac-128
  - name: P3
    frequency: 99.3
    url: https://live1.sr.se/p3-aac-128
  - name: P4 Stockholm
    short: P4 STHLM                       # optional, shorter text under the button
    frequency: 103.3
    url: https://live1.sr.se/p4sth-aac-128
  - name: Radio Browser station
    media_content_id: media-source://radio_browser/xxxxxxxx
    media_content_type: audio/mpeg
sonos_presets:                            # optional, otherwise the Sonos favorites are used
  - 80-tal                                # a Sonos favorite name (select_source)
  - name: P3
    media_content_id: https://live1.sr.se/p3-aac-128
spotify_presets:                          # PLAYLIST MEMORY buttons in Spotify mode
  - name: 80s Hits
    uri: spotify:playlist:37i9dQZF1DXb57FjYWz00c
  - name: My album
    uri: spotify:album:<album-id>
```

| Option | Default | Description |
|---|---|---|
| `entity` | auto | The main player. Defaults to the Spotify integration, then a Sonos room, then any player. |
| `spotify_entity` | auto | The Spotify integration's player. Found automatically and adds **Spotify** (your playlists) to Memory scan. |
| `spotify_speaker` | main player's name | The Spotify Connect speaker to play on: a device name from Spotify's `source_list`, or a `media_player` entity matched by its name. |
| `radio_entity` | asked | The player for radio streams. If not set, the card asks the first time you play radio and remembers the choice (per browser). If the main player isn't Spotify, it is used. |
| `sonos_entity` | auto | One Sonos `media_player`, a list of them, or `false` to turn Sonos off. By default every Sonos room in Home Assistant is used. |
| `sonos_presets` | Sonos favorites | Preset buttons in Sonos mode. Each one is a favorite name, or `name` + `media_content_id` (+ `media_content_type`). |
| `sonos_max_favorites` | `8` | The number of favorites shown as buttons when `sonos_presets` is not set (max 10). |
| `theme` | `technics` | The finish: `technics`, `onkyo`, `silver` or `champagne`. |
| `width` | `auto` | `auto`: the design follows the card width, so narrow columns get the stacked design. `wide`: always the full-width receiver design, scaled down to fit the card. `narrow`: always the stacked design, scaled to fill the card. |
| `layout` | `standard` | `compact` gives about half the height, with all knobs in one row and a smaller display. `micro` shows the display only: tap to play/pause, hold for the full receiver in a popup. |
| `popup_layout` | `standard` | The layout of the popup opened from the micro card (`standard` or `compact`). |
| `function_title` | `Function` | The title under the FUNCTION knob. |
| `transport_style` | `cassette` | `cassette` gives tape-deck piano keys and `buttons` gives the small receiver buttons. |
| `brand` / `model` | `Vintage` / `VS-880` | The text on the front panel. |
| `spotify_label` / `tuner_label` / `sonos_label` | `Spotify` / `Tuner` / `Sonos` | The names of the positions on the INPUT knob. |
| `input_title` / `speakers_title` | `Input` / `Speakers` | The titles under the selector knobs. |
| `speaker_mode` | `auto` | `auto`: Spotify players get a SPEAKERS knob (Spotify Connect devices). Other players with at most 10 sources get a SOURCE knob for their inputs, and longer lists (for example favorites) go to Memory scan. `off`: hide the knob. |
| `source_title` | `Source` | The title of the knob when it shows inputs. |
| `browse_filter` | `audio` | `audio` hides images, cameras, video and text-to-speech in the media library. `all` shows everything. |
| `browse` | `true` | Set to `false` to leave the media library out of Memory scan. |
| `spotify_browse` | `auto` | `auto` hides Spotify playlists and browsing while the Spotify integration can't browse your library (checked every 15 minutes). `on` always shows them, `off` never does. |
| `speaker_labels` | – | Renames speakers on the SPEAKERS knob, written as `original name: new name`. For Sonos rooms, use the entity id as the key. |
| `speakers` | all | Shows only these speakers (original names), in this order. |
| `debug` | `false` | Shows the active entity, its state and `supported_features` on the display's second line, and logs every command in the browser console. |
| `show_spectrum` | `true` | Shows the spectrum analyser. |
| `show_clock` | `true` | Shows a clock in standby. |
| `tuner_source` | `manual` | `manual`: the TUNER presets come from `presets`. `local`: P1, P2, P3 and the nearest P4 stations based on the home location (Sweden only), followed by any `presets`. |
| `sr_quality` | `aac-128` | Sveriges Radio stream quality: `aac-128`, `aac-320`, `mp3-96` (most compatible) or `aac-32`. |
| `local_p4_count` | `3` | The number of nearby P4 stations with `local` (1–6). |
| `tuner_latitude` / `tuner_longitude` | home location | Overrides the position used to pick P4 stations. |
| `presets` | – | Radio stations: `name`, `url` (or `media_content_id`), `media_content_type` (default `music`), `frequency`, `band` (`FM`/`AM`/`DAB`), `short`, `info`, `entity` (overrides `radio_entity`). |
| `spotify_presets` | – | Spotify URIs: `name`, `uri`, and `media_content_type` (worked out from the URI if left out), `short`, `entity`. |

### Notes
- The SPEAKERS knob shows the `source_list` of the active player and is hidden when that player has fewer than two sources. This usually means it is hidden in tuner mode.
- The INPUT knob only appears when at least one radio preset is configured.
- All names can also be set in the visual editor.
- The card remembers the selected mode and the last radio station in the browser.
- The POWER button uses `turn_on`/`turn_off` when the player supports it. Otherwise it toggles play and pause.
- With `local`, the P4 stations are picked by distance to each station's home town, so near a county border the order can differ from the official coverage area. The streams use `https://live1.sr.se/<channel>-<quality>`, following [Sveriges Radio's official list](https://om.sverigesradio.se/lankar-till-ljudstrommar-for-alla-kanaler).
- The spectrum analyser is decorative. Home Assistant does not expose real audio levels.

## Troubleshooting
- **Nothing happens when I press a button.** If Home Assistant rejects a command, the display shows `ERR <COMMAND>` together with the reason (for example "does not support this service"). Set `debug: true` to see which entity, state and `supported_features` the card is working with.
- **LinkPlay / WiiM / Arylic players** work as `entity`. Their inputs (Wi-Fi, Line-in, Bluetooth, USB DAC, …) appear on a **SOURCE** knob.
- **PLAY does nothing when the player is stopped.** Many players can't resume when nothing is queued. From stop, PLAY starts the last used preset, or opens Memory scan if there are no presets.

- **No radio stations in Memory scan?** Add the **Radio Browser** integration in Home Assistant (Settings → Devices & services). Its stations then show up under *Media library*. Or use `tuner_source: local` for Sveriges Radio.

## Spotify on a LinkPlay / WiiM (or other Spotify Connect) speaker
1. Add the **Spotify** integration. It requires Spotify Premium.
2. Use your speaker as the main player. The card finds the Spotify integration by itself:
   ```yaml
   entity: media_player.wiim_vardagsrum     # your speaker
   radio_entity: media_player.wiim_vardagsrum
   tuner_source: local
   ```
3. The **INPUT** knob then has these positions:
   - **SPOTIFY** controls your Spotify account: track info, transport, the SPEAKERS knob (Spotify Connect devices) and your playlists in ☰ MEMORY. PLAY and playlists move Spotify to the speaker first.
   - **<speaker name>** (for example VARDAGSRUM) controls the speaker itself, with a SOURCE knob for Wi-Fi, Line-in, Bluetooth and so on.
   - **TUNER** plays radio on the speaker.

The speaker is found by matching its name against Spotify's device list. If its Spotify Connect name differs, set `spotify_speaker: <Spotify name>`.

### If Spotify can't find the speaker: Spotcast
Spotify only lists speakers that have been used recently. Install [Spotcast](https://github.com/fondberg/spotcast) from HACS. The card detects it automatically and starts playlists with `spotcast.play_media` (v5) or `spotcast.start` (older versions) when the Spotify integration can't see the speaker. This is the same approach mini-media-player recommends. Options: `spotcast_entity` (the target entity for Spotcast v5) and `spotcast: false` to turn it off.

## Why Spotify sometimes "does not support" play
When Spotify isn't playing on any device, the Spotify integration only supports choosing a speaker, and it refreshes only about every 30 seconds. The card handles this itself: PLAY first moves Spotify to `spotify_speaker` (or the speaker you last chose on the knob), refreshes the entity and then starts playback. If no speaker can be woken, the display shows `NO ACTIVE DEVICE` or `SPEAKER ASLEEP`.

## Demo
Open `demo/index.html` in a browser to try the card against a simulated Home Assistant.

## Disclaimer
This is a hobby project. It is not affiliated with, endorsed by or sponsored by Spotify, Sonos, Sveriges Radio, Panasonic/Technics or Onkyo. The design is only inspired by hi-fi equipment from the late 1980s.

## License
[CC BY-NC 4.0](LICENSE) – free to use and modify for non-commercial purposes, with attribution.
