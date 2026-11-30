<style>
@import url("http://dave-tower/arwen/theme/arwen.css");
</style>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

# File System

----------------------------------------------------------------

> [Explore](./)
> [Tree](./tree.php)
> [Arwen](file:///home/dave/Mount/ARWEN/)
> [WWW](file:///home/dave/Mount/WWW/)
> [Mount](file:///home/dave/Mount/)
> [Dave](file:///home/dave/)

----------------------------------------------------------------

# Some Faves

> [ColorZilla](https://www.colorzilla.com/gradient-editor/)
> [Concepts](https://docs.google.com)
> [Arwen](https://sites.google.com/view/ncs-arwen)
> [Raindrop](https://app.raindrop.io/my/-1)
> [Morpheus](https://nyteowldave.github.io/)
> [Books Warehouse](http://dave-omega/books/tree.php)

----------------------------------------------------------------

# Reference

> [MDN](https://developer.mozilla.org/en-US/docs/Web/API)
> [JS](https://javascript.info/)
> [PHP](https://www.php.net/docs.php)
> [SQL](https://sqliteonline.com/)
> [Node](https://nodejs.org/docs/latest/api/)
> [Wiki](https://en.wikipedia.org/wiki/Portal:Computer_programming)
> [Kindle](https://read.amazon.com/kindle-library)

----------------------------------------------------------------

# Search Engine

> [Google](https://www.google.com)
> [Bing](https://bing.com)
> [Brave](https://search.brave.com/)
> [Yahoo](https://search.yahoo.com/)
> [Start Page](https://www.startpage.com/)
> [Duck-Duck Go](https://duckduckgo.com/)

----------------------------------------------------------------

# Chat Bots

> [Gemini](https://gemini.google.com)
> [Copilot](https://copilot.com/)
> [Claude](https://claude.ai)
> [ChatGPT](https://chatgpt.com/)
> [Perplexity](https://www.perplexity.ai/)
> [Johnny 5](https://sites.google.com/view/johnny-five)

----------------------------------------------------------------

# Hint

- Run `std_init()` to setup components

----------------------------------------------------------------

<fieldset>
<legend> <h2> Gadget Sections </h2> </legend>
<section id="editor_section"></section>
<section id="viewer_section"></section>
<section id="article_section"></section>
<section id="table_section"></section>
<section id="list_section"></section>
<section id="droplist_section"></section>
<section id="bookmark_section"></section>
<section id="photo_section"></section>
<section id="canvas_section"></section>
</fieldset>

----------------------------------------------------------------

<fieldset>
<legend> <h2> Office Section </h2> </legend>
<section id="office_section"></section>
</fieldset>

----------------------------------------------------------------

<fieldset>
<legend> <h2> Accounts Section </h2> </legend>
<section id="accounts_section"></section>
</fieldset>

----------------------------------------------------------------

<fieldset>
<legend> <h2> Navigation Section </h2> </legend>
<section id="navtools_section"></section>
</fieldset>

----------------------------------------------------------------

<script>
; mem =( o )=> Object.keys( o || window ).sort()
; iwm = mem()
</script>

<script>
; doc = ( document )
; doc . title = ( "Explore" )
</script>

<script>
; gid =( i )=> ( doc . getElementById( i ) )
; elx =( t )=> ( doc . createElement ( t ) )
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script src="https://nyteowldave.github.io/owl/owl.js"></script>
<script src="https://nyteowldave.github.io/owl/owl-basics.js"></script>
<script src="https://nyteowldave.github.io/owl/visit-ultra.js"></script>
<script src="https://nyteowldave.github.io/owl/enhance-hud.js"></script>
<script src="https://nyteowldave.github.io/std/api/install.js"></script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script src="https://nyteowldave.neocities.org/section-helper.js"></script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function std_init() {
	try {
		init_basics();
		install( 'hud' );
		install( 'hud-button' );
		enhance_hud . timed();
	} catch ( e ) {
		alert ( e );
		throw ( e );
	}
}
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

