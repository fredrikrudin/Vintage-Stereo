# Vintage Stereo Card

A Home Assistant Lovelace card for a **network streamer** (WiiM/LinkPlay, Cast …), **Sonos** and **internet radio**, styled like a hi-fi receiver from the 1980s. There are three designs:

- **Digital** (default) has a glowing VFD display, like a late-80s receiver.
- **Cassette deck** looks like a single early-80s tape deck: a cassette with turning reels, piano keys, a counter and a level meter.
- **Analog** has a radio dial with a glowing needle, LED VU meters, function lamps and a tape counter. It has no digital display, like an early-80s silver hi-fi stack.

All designs have rotary knobs, SPEAKERS buttons that can group speakers, cassette-deck transport keys and preset buttons with LEDs.

![Digital design – streamer](images/technics.png)

![Analog design – tuner](images/analog-tuner.png)

## Gallery

### Digital design – finishes (`theme`)

| `technics` – black, blue display | `onkyo` – black & gold, amber display |
|---|---|
| ![technics](images/technics.png) | ![onkyo](images/onkyo.png) |
| **`silver` – silver, green display** | **`champagne` – champagne, blue display** |
| ![silver](images/silver.png) | ![champagne](images/champagne.png) |

### Analog design (`style: analog`)

| Streamer – LED VU meters, tape-label "display", counter | Tuner – dial needle, signal, TUNED and FM STEREO lamps |
|---|---|
| ![Analog](images/analog.png) | ![Analog tuner](images/analog-tuner.png) |
| **Black & gold (`theme: onkyo`)** | **Compact (`layout: compact`)** |
| ![Analog onkyo](images/analog-onkyo.png) | ![Analog compact](images/analog-compact.png) |

<img src="images/analog-narrow.png" alt="Analog, narrow column" width="300"> <img src="images/analog-tuner-narrow.png" alt="Analog tuner, narrow column" width="300">

### Cassette deck design (`style: cassette`)

![Cassette deck](images/cassette.png)

| Black (`theme: technics`) | Narrow column | Micro (`layout: micro`) |
|---|---|---|
| ![Cassette black](images/cassette-black.png) | <img src="images/cassette-narrow.png" width="230"> | ![Cassette micro](images/cassette-micro.png) |

Modelled on an early-80s silver front-loading deck. The deck's parts do this:

| On the deck | Does |
|---|---|
| Cassette window | The cassette's reels turn while playing, and the tape moves from the left to the right reel during the track. The title and artist are printed on the cassette, and a warm lamp lights the window. |
| EJECT | Opens ☰ Playlists (change tape: playlists, sources and stations). |
| EJECT · ► PLAY · ❚❚ PAUSE / ◄◄ REW · ■ STOP · ►► F.F | Piano keys with polished metal caps, in two rows. PLAY and PAUSE stay down. On the radio input, REW and F.F step between stations. |
| LEFT / RIGHT meter | An orange fluorescent level meter (simulated). |
| RANDOM · MUTING · INPUT | Polished metal buttons. INPUT switches to the next input. RANDOM is hidden when the player can't shuffle. |
| TAPE knob (INPUT) | Streamer, Sonos or Radio. |
| LEVEL | Volume. |
| TAPE RUN · POWER · PHONES | The run lamp, power, and a decorative jack. |

The text on the door is set with `series` (default `Vintage series`), `brand` and `model`.

### Inputs and speakers

| Tuner – local Sveriges Radio (`tuner_source: local`) | Sonos – favorites as presets |
|---|---|
| ![Tuner](images/tuner.png) | ![Sonos](images/sonos.png) |
| **Input source / Playlists (☰ PLAYLISTS)** | **Browsing playlists with the TUNING knob** |
| ![Playlists](images/playlists.png) | ![Browsing](images/memory-scan.png) |

<img src="images/speakers.png" alt="Two speakers grouped" width="300"> <img src="images/standby.png" alt="Standby" width="560">

### Layouts (`layout`)

**`standard`** is the full receiver, shown above.

**`compact`** is about half the height, with all knobs in one row:

![Compact](images/compact.png)

**`micro`** shows the display only. Tap it to play or pause, and hold it to open the full receiver in a popup:

![Micro](images/micro.png)

![Analog micro](images/analog-micro.png)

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

- **Three inputs on the INPUT knob:**
  - **STREAMER** is your network player (WiiM/LinkPlay, Cast …), with a SOURCE knob for its inputs (Wi-Fi, Spotify, Line-in, Bluetooth, Optical …).
  - **SONOS** controls your Sonos rooms, with your Sonos favorites as presets.
  - **TUNER** plays internet radio, either your own stations or Sveriges Radio stations near you found automatically.
- **SPEAKERS buttons (A, B, C …)** work in all three inputs. Tap a speaker to add it to the group or take it out. The green LED shows the main speaker and the red LEDs show joined speakers. Grouping uses Home Assistant's `media_player.join`/`unjoin`, so it works with players that support grouping on the same platform (LinkPlay with LinkPlay, Sonos with Sonos). When nothing is playing, tapping a speaker makes it the main speaker for Sonos and the tuner.
- **VOLUME next to INPUT.** On narrow cards the two knobs share the first row. On wide cards they sit at the right, like on an amplifier.
- **FUNCTION knob** with NORMAL, RANDOM and MUTING.
- **☰ PLAYLISTS – Input source / Playlists.** A VFD-style list with a large TUNING knob for:
  - your presets,
  - the streamer's input sources,
  - **Playlists and the music library from Music Assistant** (incl. Spotify playlists), if Music Assistant is installed,
  - Spotify playlists (if the Spotify integration works; they are played on the streamer via Spotify Connect),
  - the player's library (DLNA, Radio Browser …),
  - every Sveriges Radio channel.
- **Local Swedish radio.** P1, P2, P3 and the nearest P4 stations, using Sveriges Radio's official `live1.sr.se` streams.
- **Spectrum analyser / VU meters.** These are decorative, because Home Assistant does not expose audio levels.
- **Zero-config.** The streamer, the Sonos rooms and the radio speaker are found automatically.
- **Visual editor** for the common settings.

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

- **Streamer:** a WiiM/LinkPlay player is preferred, then Cast and other players that can play media.
- **Sonos:** every Sonos room is found and added as a SONOS input.
- **Radio:** the streamer plays radio. Tap another speaker button on the TUNER input to move radio to it.

A fuller example:

```yaml
type: custom:vintage-stereo-card
style: analog                              # digital | analog | cassette
theme: silver                              # technics | onkyo | silver | champagne
layout: standard                           # standard | compact | micro
entity: media_player.wiim_vardagsrum       # the streamer
streamer_label: WiiM
tuner_source: local                        # Sveriges Radio near the home location
streamer_speakers:                         # optional, SPEAKERS buttons per input
  - media_player.wiim_vardagsrum
  - media_player.arylic_kok
speaker_labels:
  media_player.arylic_kok: Kök
presets:                                   # extra radio stations, after the local ones
  - name: Rix FM
    url: https://example.com/rixfm.mp3
```

| Option | Default | Description |
|---|---|---|
| `style` | `digital` | `digital` (VFD display), `analog` (dial, LED VU meters, tape label, counter) or `cassette` (a tape deck). |
| `theme` | `technics` (`silver` for analog and cassette) | The finish: `technics`, `onkyo`, `silver` or `champagne`. |
| `layout` | `standard` | `compact` gives about half the height. `micro` shows the display only: tap to play/pause, hold for the full receiver in a popup. |
| `popup_layout` | `standard` | The layout of the popup opened from the micro card. |
| `width` | `auto` | `auto` follows the card width. `wide` always uses the full-width design, scaled to fit. `narrow` always uses the stacked design. |
| `entity` | auto | The streamer (`media_player`). Found automatically if not set. |
| `streamer_label` / `sonos_label` / `tuner_label` | `Streamer` / `Sonos` / `Tuner` | The names on the INPUT knob. |
| `sonos_entity` | auto | One Sonos `media_player`, a list of them, or `false` to turn Sonos off. |
| `radio_entity` | streamer | A fixed player for radio. If not set, radio plays on the streamer or on the speaker you pick with the SPEAKERS buttons. |
| `streamer_speakers` / `sonos_speakers` / `tuner_speakers` | auto | The `media_player` entities shown as SPEAKERS buttons for each input (max 8). By default: players on the same platform as the streamer, all Sonos rooms, and all players that can play radio. |
| `speaker_labels` | – | Renames speakers, written as `entity_id: name`. |
| `speakers_title` / `input_title` / `source_title` / `function_title` | | The titles under the knobs and buttons. |
| `tuner_source` | `manual` | `local` fills the TUNER presets with P1, P2, P3 and the nearest P4 stations based on the home location (Sweden only), followed by `presets`. |
| `local_p4_count` | `3` | The number of nearby P4 stations (1–6). |
| `sr_quality` | `aac-128` | Sveriges Radio stream quality: `aac-128`, `aac-320`, `mp3-96` (most compatible) or `aac-32`. |
| `tuner_latitude` / `tuner_longitude` | home location | Overrides the position used to pick P4 stations. |
| `presets` | – | Radio stations: `name`, `url` (or `media_content_id`), `media_content_type` (default `music`), `frequency` (moves the dial needle), `band` (`FM`/`AM`), `short`, `entity`. |
| `spotify_presets` | – | Spotify URIs shown as presets on the STREAMER input, played via Spotify Connect. |
| `sonos_presets` | Sonos favorites | Preset buttons in Sonos mode: a favorite name, or `name` + `media_content_id`. |
| `sonos_max_favorites` | `8` | The number of favorites shown as buttons (max 10). |
| `music_assistant` / `ma_entity` / `ma_entities` | auto | [Music Assistant](https://music-assistant.io): the card finds the Music Assistant player for the streamer or Sonos room (same device or same name) and adds **Playlists** and **Music library** to ☰ PLAYLISTS, played through Music Assistant. Set `ma_entity` (for the streamer) or `ma_entities: {speaker_entity: ma_entity}` if the names differ, and `music_assistant: false` to turn it off. |
| `spotify_entity` | auto | The Spotify integration's player. Adds **Spotify** to ☰ PLAYLISTS. |
| `spotify_browse` | `auto` | `auto` hides Spotify playlists while the Spotify integration can't browse your library (checked every 15 minutes). `on` always shows them, `off` never does. |
| `spotcast` / `spotcast_entity` | auto | Uses [Spotcast](https://github.com/fondberg/spotcast), if installed, to start Spotify playlists when the Spotify integration can't see the speaker. |
| `browse` / `browse_filter` | `true` / `audio` | Shows the player's library, and hides images, cameras, video and text-to-speech from it. |
| `transport_style` | `cassette` | `cassette` gives tape-deck piano keys and `buttons` gives small receiver buttons. |
| `brand` / `model` | `Vintage` / `VS-880` | The text on the front panel. |
| `show_spectrum` / `show_clock` | `true` | Shows the spectrum analyser, and a clock in standby (digital design). |
| `debug` | `false` | Shows the entity, state and `supported_features` on the display, and logs commands in the browser console. |

### Notes
- The card checks `supported_features` before each command, so commands a player doesn't support are never sent. Rejected commands are shown on the display as `ERR …`.
- PLAY from stop starts the last preset, or opens ☰ PLAYLISTS if there is nothing to resume.
- Speakers on different platforms (for example Sonos and WiiM) can't be grouped. For the tuner, tapping such a speaker moves the radio to it instead.
- Sveriges Radio streams follow [SR's official list](https://om.sverigesradio.se/lankar-till-ljudstrommar-for-alla-kanaler). P4 stations are picked by distance to each station's home town.

## Playlists with Music Assistant (recommended)
Home Assistant's Spotify integration often can't browse playlists after Spotify's API changes. [Music Assistant](https://music-assistant.io) can, and it plays on WiiM/LinkPlay, Sonos, Cast and more.

1. Install Music Assistant and add your Spotify account and your players in it.
2. The card finds the Music Assistant player that matches your streamer or Sonos room (same device or same name).
3. Open ☰ PLAYLISTS → **Playlists**, turn the TUNING knob and press ENTER.

If the names differ, set the player yourself:

```yaml
ma_entity: media_player.vardagsrum_music_assistant
```

## Upgrading from 1.x
- The **SPOTIFY input is gone**. Spotify playing on your streamer shows up on the STREAMER input (SOURCE knob → Spotify), and Spotify playlists are under ☰ PLAYLISTS → Spotify.
- **REPEAT** was removed from the FUNCTION knob.
- **MEMORY** is now called **☰ PLAYLISTS** (Input source / Playlists).
- The **SPEAKERS knob** was replaced by SPEAKERS buttons with grouping.
- Without `entity`, the card now picks a streamer, not the Spotify account.

## Demo
Open `demo/index.html` in a browser to try the card against a simulated Home Assistant. The buttons at the top switch finish, design, layout and so on.

## Disclaimer
This is a hobby project. It is not affiliated with, endorsed by or sponsored by Spotify, Sonos, WiiM/LinkPlay, Sveriges Radio, Panasonic/Technics, Onkyo or NEC. The design is only inspired by hi-fi equipment from the 1980s.

## License
[CC BY-NC 4.0](LICENSE) – free to use and modify for non-commercial purposes, with attribution.
