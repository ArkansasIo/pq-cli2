<p align="center">
  <img alt="Progress Quest" src="http://progressquest.com/pq.png">
</p>

Relive the great adventure… this time in the terminal realm!

- Progress Quest site:  http://progressquest.com/
- Online version:       http://progressquest.com/play/
- Original version:     https://bitbucket.org/grumdrig/pq

## Browser edition

A browser-playable edition is published with GitHub Pages:

- [Play Progress Quest in your browser](https://arkansasio.github.io/pq-cli2/game.html)
- [Browser edition homepage](https://arkansasio.github.io/pq-cli2/)

The browser edition runs as a static single-player game. It supports character
creation, automatic adventuring, equipment and inventory, quests, browser-local
autosaves, and JSON save import/export. The game now includes spell learning, talent progression, profession training, dungeon rewards, eight equipment slots, inventory equipping, gathering, recipe-based crafting, a merchant, consumable healing tonics, and claimable achievements. The Browser Adventure and Systems Codex
now synchronize the shared character profile (name, level, gold, attributes,
inventory and equipment) through browser local storage. The browser implementation
is a separate adaptation; it does not yet reproduce every event and data table
from the Python simulation or read/write the original `.pqw` format. The Python
terminal edition remains the reference implementation for full game logic and
native `.pqw` compatibility.

## RPG / MMORPG systems portal

The [Systems Codex](https://arkansasio.github.io/pq-cli2/systems.html) provides
dedicated navigation and subpages for character progression, inventory,
equipment, spells, quests, world regions, dungeons, raids, professions,
guilds, parties, PvP, achievements, codex entries and settings. Its profile
state is stored locally in the browser. Multiplayer-facing systems are
currently local simulations and do not provide real-time online networking.

## Features

- Faithful port of the game logic
- Saves (with backups) to `$XDG_CONFIG_HOME/pqcli/save.dat`
- Terminal interface that comes in 2 flavors:
    - Rich and colorful (`--curses`, default)
    - Minimal, suitable for raw grind (`--basic`)
- Ideal to run on your server

## How it looks like

Curses interface:

![Screenshot](screen-curses-logo.png)
![Screenshot](screen-curses.png)

Basic interface:

![Screenshot](screen-basic.png)

## How to install

If you have Python 3.10 or newer, just run `pip install --user pqcli` and you're good to go!
Then type `pqcli` to run the game.

In case if you want to use the git version, the process is just a bit more complex:

```console
$ git clone https://github.com/rr-/pq-cli.git
$ cd pq-cli
$ pip install --user .
```

## Docker / Docker Compose

The repository includes a `Dockerfile` and `docker-compose.yml` that run the
game with `--basic` and keep save data in a persistent named volume.

There is no registry pipeline required for this setup: build locally, then run
with Compose.

```console
# Build image locally from the Dockerfile
docker compose build

# First run (interactive): create your character in the shared save volume
docker compose run --rm pqcli-init

# Later runs on a server (detached, default save slot 1):
docker compose up -d pqcli

# List existing saves in the same volume:
docker compose run --rm pqcli-init pqcli --basic --list-saves

# Change detached slot if needed (example: slot 2):
PQCLI_SAVE_SLOT=2 docker compose up -d pqcli

# Follow logs / stop detached container:
docker compose logs -f pqcli
docker compose stop pqcli
```

On first run, if no save data exists in the mounted volume, `pqcli` will
automatically launch an interactive character-creation bootstrap in CLI mode
before starting the normal interface.

For server usage, run first-time setup without a forced slot (`pqcli-init`),
then run the long-lived detached service (`pqcli`) that loads slot `1` by
default.

## Customizing the adventure

All word lists (monsters, spells, equipment, races, classes, titles and so on)
live in JSON files. To change them, copy the built-in files somewhere and edit
them:

```console
$ pqcli --dump-data ~/.config/pqcli/data
```

On startup, pqcli reads `$XDG_CONFIG_HOME/pqcli/data/` (or the directory
given with `--data-dir DIR`). Each `NAME.json` there replaces the built-in
list of the same name. Files you leave out fall back to the built-in lists,
so you can delete the copies you don't change. If a file is malformed, pqcli
prints what is wrong and refuses to start.

The available files are `spells`, `offense_attrib`, `defense_attrib`,
`offense_bad`, `defense_bad`, `shields`, `armors`, `weapons`, `specials`,
`item_attrib`, `item_ofs`, `boring_items`, `monsters`, `races`, `classes`,
`titles`, `impressive_titles` and `combat_verbs`.

For example, to vary the combat descriptions, create `combat_verbs.json`.
`{target}` is replaced with the enemy:

```json
[
  "Executing {target}",
  "In a fierce battle to thwart {target}",
  "Fighting bravely against {target}",
  "Kicking the butt of {target}"
]
```

A few things to keep in mind:

- Order matters in `spells.json`: spells are learned roughly from the top
  down, so keep weaker spells first.
- Titles near the top of `titles.json` show up more often.
- Stats in `races.json` and `classes.json` are written as `STR`, `CON`,
  `DEX`, `INT`, `WIS`, `CHA`, `HP Max` or `MP Max`.
- Existing characters keep their race and class even if you remove them from
  the lists.

## Moving characters to and from the web version

pqcli reads and writes the `.pqw` files that the
[web version](http://progressquest.com/play/)'s roster page saves and
loads. A character keeps its random number generator state either way, so
it carries on exactly as it would have where it came from.

- In either interface, pick *Import* or *Export* from the main menu.
- From the command line:

  ```console
  $ pqcli --import-save Grumdrig.pqw
  $ pqcli --list-saves
  1. Grumdrig
  $ pqcli --export-save 1 Grumdrig.pqw
  ```

Export never overwrites an existing file. pqcli plays offline only, so
online realm, guild and motto settings are dropped on import, with a
warning.

## Contributing

```sh
# Clone the repository:
git clone https://github.com/rr-/pq-cli.git
cd pq-cli

# Install to a local venv:
uv sync

# Install the git hooks (formatting, linting, commit messages):
uv run prek install

# Run the game and the tests:
just run
just test
```

This project uses [uv](https://docs.astral.sh/uv/) for packaging.
Install instructions are available at [uv#installation](https://docs.astral.sh/uv/getting-started/installation/).
The `justfile` needs [just](https://github.com/casey/just); without it, use
`uv run pqcli` and `uv run pytest`.

## Troubleshooting

### `_curses.error: init_pair() returned ERR`

If running on Linux and you get the error `_curses.error: init_pair() returned ERR`,
try making sure that your `$TERM` variable is set to a value which supports
256 colors, such as via the following:

    TERM=xterm-256color pqcli


### Expanded Systems Codex navigation

The Systems Codex includes searchable, collapsible category menus with direct
subpage links, expand/collapse controls, and responsive layouts. Its expanded
directory covers character progression, inventory, equipment, spells, quests,
world exploration, dungeons, raids, professions, guilds, parties, PvP,
achievements, collections, mounts, companions, housing, appearance, pets,
economy, mail and trading, factions, events, towers, rifts, boonstones, runes,
relics, seasons, leaderboards, social tools, interface configuration,
accessibility, and account settings. The additional directory pages are local
browser reference panels; they do not imply that online services or server-side
features are implemented.

## Expanded fantasy RPG content library

The browser adventure includes an original fantasy content catalog with 16 dungeon expeditions, eight raid dossiers, named boss rosters, repeatable local challenge records, equipment rarity and item levels, weapon and armour set bonuses, rune effect references, and discoverable world rumours. Open the **Armory** and **Rumours** pages in the game navigation to browse the catalogs.

Dungeon and raid challenge buttons award local simulated progression and catalog rewards. Raid group sizes and boss rosters are encounter design data only: the static GitHub Pages build does not provide live matchmaking, multiplayer combat, server-authoritative loot, or persistent online realms. Armory codex samples and rune inscriptions are collection/reference features, not a complete affix-roll or socket-combat system. All names, descriptions and item designs in this expansion are original.

### Loot affixes and item forge

Combat loot can roll rarity-based affix descriptions. Equipped gear contributes a small defensive gear-power value to the local auto-battle simulation. The Armory forge supports ten enhancement ranks, salvaging spare inventory items into iron/arcane materials, and recording up to two rune sockets per equipped weapon. Dungeon and raid challenge rewards provide forge materials. Affix descriptions currently act as item modifiers in the catalog, while full attribute-sheet recalculation and individual rune combat effects remain future work.


## Boss encounters and combat progression

The browser edition now includes a local, turn-based boss encounter layer for its dungeon and raid boards:

- Dungeon guardians use a two-phase encounter with a distinct empowered phase.
- Raid dossiers advance through their listed boss roster, with an empowered final boss.
- Attack, guard, tonic and retreat actions are available during an encounter.
- Boss victories grant the expedition's listed reward, XP, gold and crafting materials, with a chance for a named trophy drop.
- Weapon mastery advances by weapon family as attacks are made and increases boss damage at mastery thresholds.
- Equipped affixes, socketed rune attributes and recognized armour/weapon set thresholds contribute to displayed attributes and combat mitigation.

This remains a local single-player simulation. Raid group sizes are encounter-design reference values; there is no online party formation, server authority, shared world, matchmaking or synchronized multiplayer combat. Boss rewards and combat state are stored in the browser save.
