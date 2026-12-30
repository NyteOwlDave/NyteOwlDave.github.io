
/*
    Morpheus Transport Components
    Omega Edition ~ 2026-DEC-29
    Morpheus Download
    morpheus-download.js
*/

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

function MorpheusDownload() {
    const mod = ( MorpheusDownload );
    mod . title = "Morpheus Download";
    tips( mod );
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

;( ( ops ) => {

const con$ = ( console  );
const doc$ = ( document );
const wnd$ = ( window   );

const repo$     = "https://github.com/nyteowldave/nyteowldave.github.io";
const morpheus$ = "https://nyteowldave.github.io";
const gempath$  = "std/api/gems";
const gemlist$  = "gem.list";

const gad =( o )=> ( o instanceof HTMLElement );
const ged =( o )=> ( o instanceof HTMLTextAreaElement );
const gid =( i )=> ( doc$ . getElementById( i ) );
const jyt =( o )=> ( con$ . debug( o ) );
const str =( o )=> String( o || "" ).trim();

function exists( mth ) {
    return ( "function" === typeof wnd$[ mth ] );
}

function say( s ) {
    const w = ( window );
    if (! say . muted$ ) {
        jyt( s );
    }
    if ( exists( "say" ) ) {
        w . say( s ); return;
    }
    if ( exists( "message" ) ) {
        w . message( s ); return;
    }
    if ( exists( "announce" ) ) {
        w . announce( s ); return;
    }
    if ( exists( "blurt" ) ) {
        w . blurt( s ); return;
    }
    if (! say . silent$ ) {
        w . alert( s );
    }
}

;
; say . muted$  = ( false )
; say . silent$ = ( false )
;

function psk( a, b, c ) {
    return ( [ a, b, c ] .join( "/" ) );
}

function home() { return visit( morpheus$ ); }
function repo() { return visit( repo$     ); }

function resolve( ed ) {
    if ( "string" === typeof ed ) {
        const id = str( ed );
        if ( id . length > 0 ) {
            ed = ( gid( id ) );
        } else {
            throw new Error( "Expected : Editor ID" );
        }
    }
    if ( gad( ed ) ) {
        if ( ged( ed ) ) {
            return ( ed );
        } else {
            throw new Error( "Expected : Editor Reference" );
        }
    }
    throw new Error( "Expected : Editor ID or Reference" );
}

function gems() {
    const mod = ( gems );
    mod . title = "Morpheus Gems";
    tips( mod );
}

; ( gems )
. address = function() {
	return psk( morpheus$, gempath$, gemlist$ );
}
;

; ( gems )
. list = function( editor, options ) {
    const ed = resolve( editor );
	const u = gems . address();
	function reject( e ) {
		ed . error  = ( e );
		say( "SEE : sce.error" );
	}
	function accept( e ) {
		ed . output = ( s );
		say( "SEE : sce.output" );
	}
    ed . title  = ( "gem.list" );
	ed . input  = ( "// " + u  );
	ed . error  = ( "" );
	ed . output = ( "" );
	return request( u, accept, reject, options );
}

function request( url, accept, reject, options={} ) {
	function oops( e ) {
		jot( "Request FAILED" );
		if ( exists( "reject" ) ) {
			reject( e );
		} else {
			jyt( e );
		}
    }
	function cool( s ) {
		jot( "Request Succeeded" );
		if ( exists( "accept" ) ) {
			accept( s );
		} else {
			jyt( s );
		}
	}
	say( "Request : " + url );
    request . recent = ( url );
	const r = fetch( url, options );
	;  ( r )
	. then  ( rsp => rsp.text() )
	. then  ( cool )
	. catch ( oops )
	;
	return ( r );
}

const prolog$ = {
  say , jyt
, gid , gad , ged
, str , psk
};

ops . title = "Morpheus Download";

ops . prolog  = ( prolog$ );
ops . home    = ( home    );
ops . repo    = ( repo    );
ops . gems    = ( gems    );
ops . exists  = ( exists  );
ops . request = ( request );
ops . resolve = ( resolve );
ops . members = Object.keys( ops ).sort();

;
; console . info( "Initialized : Morpheus Download" )
;

} )
( MorpheusDownload )
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
;
; console . info( "Loaded : Morpheus Download" )
;
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

