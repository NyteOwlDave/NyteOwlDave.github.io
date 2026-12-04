/*
    std-app.js
*/


function acquire() {
    const ops = ( acquire );
    const t = ( ops . title = "Acquire" );
    const m = Object.keys( ops ).sort();
    m . unshift( `` );
    window.alert( m . join( "\n" ) );
}

acquire.node = function( type, owner ) {
    const d = document;
    const e = d . createElement( type );
    if ( owner ) {
        return ( owner . appendChild( e ) );
    } else {
        return ( e );
    }
};

acquire.theme = function( url ) {
    const se = acquire . node( "STYLE" );
    console . info( "Loading : " + url );
    se . innerText = [
        `@import url("`, `");`
    ].join( url );
    const d = document;
    d . head . appendChild( se );
    return ( se );
};

acquire.script = function( url ) {
    const se = acquire . node( "SCRIPT" );
    console . info( "Loading : " + url );
    se . src = ( url );
    const d = document;
    d . body . appendChild( se );
    return ( se );
};

acquire.themes = function( list ) {
    const acq =( url )=> acquire.theme( url );
    list.forEach( acq );
};

acquire.scripts = function( list ) {
    const acq =( url )=> acquire.script( url );
    list.forEach( acq );
};


// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

function on_page_load( event ) {
    try {
        if ( "function" === typeof window.main ) {
            window.main( event );
        }
        console . info( "Initialized Application" );
    } catch ( e ) {
        alert( e );
        throw( e );
    }
}

addEventListener( "load", on_page_load );

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const AppThemes = [];

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const AppScripts = [
  "https://nyteowldave.github.io/owl/owl-prolog.js"
, "https://nyteowldave.github.io/owl/owl-basics.js"
, "https://nyteowldave.github.io/owl/owl.js"
, "https://nyteowldave.github.io/owl/visit-ultra.js"
, "https://nyteowldave.github.io/owl/enhance-hud.js"
, "https://nyteowldave.github.io/std/api/install.js"
];

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

const App = {};

App . state = {
  themes  : AppThemes
, scripts : AppScripts
};

App.init = function() {
    if ( "function" !== typeof message ) {
        message = ( window.say || console.log );
    }
    init_basics();
    install( 'hud' );
    install( 'hud-button' );
    enhance_hud.timed();
};

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

acquire.themes ( AppThemes  );
acquire.scripts( AppScripts );

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

;
; console . info( "Loaded : std-app.js" )
;