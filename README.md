# Music Assistant Media Player cards for Home Assistant

Two dashboard cards for [Music Assistant](https://www.music-assistant.io/) players. Cover art is always shown; every other button, switch and line of text can be turned on or off.

![Overview of all layouts](images/overview.jpg)

- **Music Assistant Player** (`custom:musicassistant-player-card`): one player.
- **Music Assistant Players** (`custom:musicassistant-players-card`): several players, as a featured player, a list or tiles.

Both cards have a visual editor, take their colors from the cover art, and are available in English and Dutch. Buttons a player does not support stay hidden. Other `media_player` entities work too, without the Music Assistant extras.

## Installation

### Marketplace (Home Assistant 2026.11 and later) or HACS

1. Go to **Settings > Marketplace** and choose **Add from link** (in HACS: **Custom repositories**, type **Dashboard**).
2. Enter `https://github.com/martijntalens/musicassistant-mediaplayer`.
3. Install the card and reload your browser.

### Manual

1. Copy `musicassistant-mediaplayer.js` to `/config/www/`.
2. Add `/local/musicassistant-mediaplayer.js?v=1.0.0` as a **JavaScript module** under **Settings > Dashboards > Resources**. Change the version number after every update.

## One player

```yaml
type: custom:musicassistant-player-card
entity: media_player.living_room
layout: auto
show:
  shuffle: false
  crossfade: true
```

| Option | Default | Description |
| --- | --- | --- |
| `entity` | required | A `media_player` entity |
| `name` | entity name | Name to show |
| `layout` | `auto` | `auto`, `cover`, `horizontal` or `compact` |

## Several players

```yaml
type: custom:musicassistant-players-card
title: Music
label: music_assistant_player
layout: featured
```

| Option | Default | Description |
| --- | --- | --- |
| `label` | | Label ID; shows every media player whose entity or device has it |
| `entities` | | List of players. Can be combined with `label` |
| `exclude` | | Players to leave out |
| `title` | | Card title |
| `layout` | `featured` | `featured`, `list` or `grid` |
| `playing_first` | `true` | Put playing players first |
| `hide_idle` | `false` | Hide players that are not playing or paused |
| `hide_unavailable` | `true` | Hide unavailable players |
| `min_tile_width` | `160` | Minimum tile width in pixels, for `grid` |

Without `label` and `entities`, the card shows all Music Assistant players. In YAML, a player can have its own name and buttons:

```yaml
entities:
  - media_player.kitchen
  - entity: media_player.office
    name: Office
    show:
      volume_slider: false
```

## Options for both cards

| Option | Default | Description |
| --- | --- | --- |
| `show` | see below | What to show or hide |
| `background` | `artwork` | `artwork` (blurred cover) or `theme` |
| `accent_from_cover` | `true` | Use a color from the cover art |
| `seek_step` | `10` | Seconds for the seek buttons |
| `volume_step` | `5` | Percentage for the volume buttons |
| `tts_entity` | first in the list | Text-to-speech engine for announcements |
| `extra_entities` | | Scripts, scenes, switches, buttons and so on to add as buttons |
| `language` | your Home Assistant language | `en` or `nl` |

### `show`

| Group | On by default | Off by default |
| --- | --- | --- |
| Information | `player_name`, `state`, `title`, `artist`, `album` | `active_source` |
| Playback | `play_pause`, `previous`, `next`, `shuffle`, `repeat`, `progress`, `time` | `stop`, `seek_backward`, `seek_forward`, `power` |
| Volume | `volume_slider`, `mute`, `volume_percentage` | `volume_buttons` |
| Music Assistant | `favorite` | `crossfade`, `autoplay` |
| Panels and buttons | `queue`, `library`, `group`, `transfer` | `source`, `sound_mode`, `announce`, `clear_queue`, `more_info` |
| Several players only | `header`, `pause_all` | |

## Good to know

- Tapping a track in the queue adds it again and plays it right away. The card does not jump to that position in the queue.
- Radio streams have no duration, so they show a LIVE badge instead of a progress bar.
- Playing something from the library replaces the queue. Use the add button to keep the current queue.

## Development

There is no build step and there are no dependencies. The demo uses simulated players and loads its icons from a CDN. Start a web server in the repository and open <http://localhost:8765/demo/>:

```shell
python -m http.server 8765 --bind 127.0.0.1
```
