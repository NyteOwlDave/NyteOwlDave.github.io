<script>
document . title = "HUD Hotkeys";
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<style>
@import url("https://nyteowldave.github.io/owl/owl.css");
</style>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

[me-morpheus]:
<https://nyteowldave.github.io/notes/hud-hotkeys.html>
"Morpheus Edition"

[me-omega]:
<http://dave-omega/app/morpheus/notes/hud-hotkeys.html>
"Omega Edition"

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

### ༺ ( HUD Editor ) ༻

----------------------------------------------------------------

> ( __TODO__ : Add `Thunder App` Support )

----------------------------------------------------------------

# Hotkey Assignments

> [Morpheus Edition][me-morpheus]
> [Omega Edition][me-omega]

----------------------------------------------------------------

# No Modifier

| Name  | Action Taken |
|-------|--------------|
| TAB   | Insert Tab   |
| SCRLK | Toggle HUD   |

----------------------------------------------------------------

# Alt + Name

| Name  | Action Taken |
|-------|--------------------|
| ENTER | Run Editor Script  |

----------------------------------------------------------------

# Alt Plus Letter

| Name | Action Taken |
|------|-------------------------|
|  B   | Visit BASIC             |
|  C   | Visit Concept           |
|  H   | Visit Hot Keys          |
|  I   | Visit Cloud Store       |
|  J   | Show Session Store Keys |
|  K   | Show Local Store Keys   |
|  M   | Show Global Methods     |
|  N   | Visit NyteOwl Home      |
|  S   | Visit Scripts           |
|  V   | Visit Vista Notes       |
|  X   | Swap Memo               |
|  Z   | Zoom Editor             |

----------------------------------------------------------------

# Status

| ? | Action Taken            | Done | Verified |
|---|-------------------------|------|----------|
| B | Visit BASIC             |  T   |    F     |
| C | Visit Concept           |  T   |    F     |
| H | Visit Hot Keys          |  T   |    F     |
| I | Visit Cloud Store       |  T   |    F     |
| J | Show Session Store Keys |  T   |    F     |
| K | Show Local Store Keys   |  T   |    T     |
| M | Show Global Methods     |  T   |    F     |
| N | Visit NyteOwl Home      |  T   |    F     |
| S | Visit Scripts           |  T   |    F     |
| V | Visit Vista Notes       |  T   |    F     |
| X | Swap Memo               |  T   |    T     |
| Z | Zoom Editor             |  T   |    T     |

----------------------------------------------------------------

# Unassigned

- `A` ∙ `D` ∙ `E` ∙ `F`
- `G` ∙ `L` ∙ `O` ∙ `P`
- `Q` ∙ `R` ∙ `T` ∙ `U`
- `W` ∙

----------------------------------------------------------------

# Future Candidates

- [ ] Idea Flip
- [ ] Simple Mind Map
- [ ] Google Keep
- [ ] Google Search
- [ ] Snoopy's Dog House
- [ ] Venus
- [ ] Thalia
- [ ] Code Pen
- [ ] Git Hub
- [ ] MS Apps

----------------------------------------------------------------

# Proposed Hotkeys

| Name | Action Taken |
|------|--------------------------|
|  ~   | Toggle Drive Letter Mode |

----------------------------------------------------------------

# Proposed Drive Letter Actions

| Name | Action Taken |
|------|--------------------------|
|  A   | Visit Multiverse         |
|  B   | Visit BASIC Editor       |
|  C   | Visit Concepts           |
|  D   | Visit Dorothy            |
|  E   | Visit Emokeys            |
|  F   | Visit Casper             |
|  G   | Visit Gemini             |
|  H   | Visit Hotkeys            |
|  I   | Visit I-Drive            |
|  J   | Visit JS Info            |
|  K   | Visit Google Keep        |
|  L   | Visit Tiny CC            |
|  M   | Visit MDN                |
|  N   | Visit Google Notebooks   |
|  O   | Visit Keycodes           |
|  P   | Visit P5 Sketches        |
|  Q   | Visit SQLite             |
|  R   | Visit Raindrop           |
|  S   | Visit Google Sites       |
|  T   | Visit Tick-Tick          |
|  U   | Visit Unicode Compart    |
|  V   | Visit Google Voice       |
|  W   | Visit Athena             |
|  X   | Visit Math Jax Editor    |
|  Y   | Visit Morpheus           |
|  Z   | Visit Zeddicus           |

----------------------------------------------------------------

# Addresses

| Name | Place              | Address   |
|------|--------------------|-----------|
|  A   | Multiverse         | <input /> |
|  B   | BASIC Editor       | <input /> |
|  C   | Concepts           | <input /> |
|  D   | Dorothy            | <input /> |
|  E   | Emokeys            | <input /> |
|  F   | Casper             | <input /> |
|  G   | Gemini             | <input /> |
|  H   | Hotkeys            | <input /> |
|  I   | I-Drive            | <input /> |
|  J   | JS Info            | <input /> |
|  K   | Google Keep        | <input /> |
|  L   | Tiny CC            | <input /> |
|  M   | MDN                | <input /> |
|  N   | Google Notebooks   | <input /> |
|  O   | Keycodes           | <input /> |
|  P   | P5 Sketches        | <input /> |
|  Q   | SQLite             | <input /> |
|  R   | Raindrop           | <input /> |
|  S   | Google Sites       | <input /> |
|  T   | Tick-Tick          | <input /> |
|  U   | Unicode Compart    | <input /> |
|  V   | Google Voice       | <input /> |
|  W   | Athena             | <input /> |
|  X   | Math Jax Editor    | <input /> |
|  Y   | Morpheus           | <input /> |
|  Z   | Zeddicus           | <input /> |

----------------------------------------------------------------

# Improve Me

- [ ] Thunder HUD Header & Footer ( Arwen Examples )
- [ ] Finish AddressTable Component ( embedded )

----------------------------------------------------------------

<!-- [ Add Thunder HUD !!! ] -->
<header></header>
<footer></footer>

----------------------------------------------------------------

<script>
function AddressTable() {}
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
; ( ( ops ) => {

function _todo_( s ) {
    alert( "TODO : " + s );
}

function read() {
    _todo_( "read()" )
}
function write() {
    _todo_( "write()" )
}

function persist() {
    _todo_( "persist()" )
}
function recover() {
    _todo_( "recover()" )
}

function save() {
    _todo_( "save()" )
}
function open() {
    _todo_( "open()" )
}

function edit() {
    _todo_( "edit()" )
}

function list() {
    _todo_( "list()" )
}

function json() {
    _todo_( "json()" )
}

function inputs() {
    const d = ( document );
    const q = "TD INPUT";
    const m = Array.from(
        d querySelectorAll( q )
    );
    return ( m );
}

ops.inputs  = ( persist );
ops.persist = ( persist );
ops.recover = ( recover );
ops.read    = ( read    );
ops.write   = ( write   );
ops.save    = ( save    );
ops.open    = ( open    );
ops.edit    = ( edit    );
ops.list    = ( list    );
ops.json    = ( json    );

} )
( AddressTable )
;
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

