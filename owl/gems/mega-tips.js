/*

    Arwen's Toolkit Components
    Morpheus Edition ~ 2026-DEC-18
    Show Object Members
    mega-tips.js

*/


// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

function mega_tips( o, title, ed ) {
    try {
        const LF$ = "\n";
        const str_opt =( s, t="?" ) => (
            str( s ) || str( t ) || "?"
        );
        const ops = ( mega_tips );
        const m = ( mem( o ) );
        const t = (
            str_opt(
                ( title )
              , ( ops . identify ( o ) )
            )
        );
        if (! ops . edit( m, t, ed ) ) {
            ops . show( m, t );
        }
    } catch ( e ) {
        console . error ( e );
        window  . alert ( e );
    }
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

; ( mega_tips )
. bracket = function( title ) {
    const ops = ( mega_tips );
    const t = str( title );
    let s;
    if ( t ) {
        s = ( t + " Members" );
    } else {
        s = "Members";
    }
    return ( `ã€– ${s} ã€—` );
}
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

; ( mega_tips )
. identify = function( o ) {
    const ops = ( mega_tips );
    const _pn =( s )=> ( ops . proper( s ) );
    if ( o instanceof Object ) {
        return (
             _pn( o . title    )
          || _pn( o . name     )
          || _pn( o . id       )
          || _pn( o . nodeName )
        );
    }
    throw new Error( "Expected : Object Reference" );
}
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

;( mega_tips )
. proper = function( s ) {
    const ops = ( mega_tips );
    s = str( s );
    if ( s ) {
        const pfx = ( s ).slice( 0, 1 ).toUpperCase();
        const sfx = ( s ).slice(    1 ).toLowerCase();
        return ( pfx + sfx );
    }
    return ( s );
}
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

; ( mega_tips )
. kebob = function( s ) {
    const ops = ( mega_tips );
    s = str( s );
    if ( s ) {
        s = ops . replace( s, " ", "-" );
    }
    return ( s );
}
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

; ( mega_tips )
. replace = function( s, what="\n", subst="\n" ) {
    const ops = ( mega_tips );
    const p = (
        ( str( s ) )
        . split( what )
        . map( str )
        . filter( nop )
    );
    return ( ( p ) . join( subst ) );
}
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

; ( mega_tips )
. compact = function( s ) {
    const ops = ( mega_tips );
    return ( ops . replace( s ) );
}
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

; ( mega_tips )
. edit = function( o, t, ed ) {
    const ops = ( mega_tips );
    if ( Array . isArray( o ) ) {
        o = ( o .join( "\n" ) );
    } else if ( o instanceof Object ) {
        o = Object.keys( o ).sort();
    } else {
        o = String( o );
    }
    if ( ed instanceof HTMLTextAreaElement ) {
        ed . title = ( t );
        ed . value = ( o );
        return ( true );
    } else if ( ed instanceof HTMLPreElement ) {
        ed . title = ( t );
        ed . innerText = ( o );
        ed . contentEditable = ( true );
        return ( true );
    } else {
        return ( false );
    }
}
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

; ( mega_tips )
. show = function( v, t ) {
    const LF$ = "\n";
    const ops = ( mega_tips );
    v . unshift( ops . bracket( t ) + LF$ );
    window . alert( v . join( LF$ ) );
};

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

; ( mega_tips )
. features = function( ed ) {
    const ops = ( mega_tips );
    const f = ( "feature" );
    const q = ( `[${f}]`  );
    const m = all( q );
    const a =( ce )=> ( ce . getAttribute( f ) );
    const v = ( m . map( a ) );
    const t = ( "Embedded Features" );
    if (! ops . edit( v, t, ed ) ) {
        ops . show( v, t );
    }
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

;
; console . info( "Loaded : mega_tips.js" )
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

