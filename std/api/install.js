
/*
    install.js
    Morpheus Gems

    Updated ~ 2026-NOV-05 ~ Omega
*/


// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

function install( package ) {
    const ops = ( install );
    const key = String( package || "" ).trim();
    if (! key ) {
        throw new Error( "Expected : Package Key" );
    }
    let se;
    if ( se = ops . locate( key ) ) {
        console . debug( "Already Installed : " + key );
        return ( se ); 
    }
    const packages = ( ops . packages );
    const u = (
        packages[ key ] || packages[ "?" ]
    );
    const doc = ( document );
    se  = doc . createElement( "SCRIPT" );
    se  . package = ( key );
    doc . body . appendChild( se );
    se  . src = ( u );
    const msg = ( `Installing package "${package}"` );
    ops . message( msg );
    if ( "hud" === package ) {
        ops . suggest( "hud-button" );
    } else if ( "hud-button" === package ) {
        ops . suggest . action( "add_hud_button()" );
    } else {
        ops . suggest . action( "hud.recover.hash()" );
    }
    return ( se );
};

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

install.packages = {
  "?"   : "https://nyteowldave.github.io/std/api/installer/hud-installer.js"
, "hud" : "https://nyteowldave.github.io/std/api/installer/hud-installer.js"
, "hud-ideas"  : "https://nyteowldave.github.io/std/api/installer/hud-ideas-installer.js"
, "hud-demo"   : "http://dave-omega/demo/web/gems/hud-installer.js"
, "hud-button" : "https://nyteowldave.github.io/std/api/installer/hud-button-installer.js"
, "hud-button-demo" : "http://dave-omega/demo/web/gems/hud-button-installer.js"
, "jeannie"       : "https://nyteowldave.github.io/std/api/installer/jeannie-installer.js"
, "links-table"   : "https://nyteowldave.github.io/std/api/installer/links-table-installer.js"
, "links-table-2" : "https://nyteowldave.github.io/std/api/installer/links-table-2-installer.js"
, "flash-gadget"  : "https://nyteowldave.github.io/std/api/installer/flash-gadget-installer.js"
};

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

install.hints = function( gadget ) {
    const t = ( "Installable Packages" );
    const m = Object.keys( install.packages ).sort();
    if ( gadget instanceof HTMLElement ) {
        populate( gadget, t, m );
    } else {
        m . unshift( `〖 ${t} 〗\n` );
        window . alert( join( m ) );
    }
    function join( o ) {
        return ( o.join( "\n" ) );
    }
    function populate( ge, title, keys ) {
        const nname = ( ge.nodeName );
        switch ( nname ) {
        case "SELECT" : case "DATALIST" :
            return kids( ge, title, keys, "OPTION" );
        case "UL" : case "LI" :
            return kids( ge, title, keys, "LI" );
        case "TEXTAREA" :
            return edit( ge, title, keys );
        case "PRE" :
            return view( ge, title, keys );
        };
        throw new Error( "Not Supported : " + nname );
    }
    function node( pe, n, v ) {
        const ce = document . createElement( n );
        ce . value       = ( v );
        ce . textContent = ( v );
        return ( pe . appendChild( ce ) );
    }
    function kids( ge , title , keys, nname ) {
        ge . title = ( title );
        ge . innerHTML = "";
        const add =( v )=> ( node( ge , nname, v ) );
        keys . forEach( add );
    }
    function edit( ge , title , keys ) {
        ge . title = ( title );
        ge . value = ( join( keys ) );
    }
    function view( ge , title , keys ) {
        ge . title     = ( title );
        ge . innerText = ( join( keys ) );
    }
};

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

install.inspect = function() {
    const ops = install;
    const t = Object.keys( ops.packages ).sort();
    delete t[ "?" ];
    const g = "〖 Installable Packages 〗";
    const c = console;
    c.clear();
    c.group( g );
    c.table( t );
    c.groupEnd();
    ops.message( "See Debug Console", true );
};

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

install.suggest = function( package ) {
    const ops = install;
    const cmd = ( `install( '${package}' )` );
    ops . suggest . action( cmd );
};

install.suggest.action = function( s ) {
    const ops = install;
    if ( "function" === typeof suggest ) {
        suggest( s );
    } else {
        const id = ( "footer_input" );
        const ie = document.getElementById( id );
        if ( ie ) {
            ie . value = ( s );
        } else {
            console.warn( `No Footer Input was located` );
        }
    }
    ops.indicator();
};

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

install.message = function( s, loud ) {
    if ( "function" === typeof message ) {
        message( s );
    } else {
        console.info( s );
        if ( loud ) {
            alert( s );
        }
    }
};

install.indicator = function() {
    const ce = doc . querySelector( "footer" );
    if ( ce ) {
        const st = ce . style;
        st . borderRight = "10px solid #70F0A0E7";
    }
    return;
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

install.locate = function( package, confirm ) {
    const ops = ( install );
    const m = ( ops.removable() );
    const w = ( se )=> ( package === se.package );
    const v = ( m . filter( w ) );
    if ( confirm ) {
        if ( v ) {
            console . info( "Package Installed : " + package );
            return ( true );
        } else {
            console . info( "Package NOT Installed : " + package );
            return ( false );
        }
    }
    return ( v[ 0 ] );
};

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

install.removable = function( show ) {
    const m = all( "SCRIPT" );
    const w =( se )=> ( "string" === typeof se.package );
    const v = ( m . filter( w ) );
    if ( show ) {
        const t = "Installed Packages";
        const key =( se )=> ( se . package );
        const keys = ( m . map( key ) );
        keys . unshift( `〖 ${t} 〗\n` );
        window . alert( keys . join( "\n" ) );
    } else {
        return ( v );
    }
};

install.remove = function( package ) {
    const ops = ( install );
    const se = ( ops . locate( package ) );
    if ( se ) {
        se . remove();
        console . debug( "Removed Package : " + package );
        return ( true );
    } else {
        se . remove();
        console . debug( "Missing Package : " + package );
        return ( false );
    }
};

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

;
; console.log( `Loaded "install.js" API Module` )
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

/*

# Handy Links

- https://github.com/NyteOwlDave/
- https://github.com/NyteOwlDave/NyteOwlDave.github.io/actions
- https://github.com/NyteOwlDave/NyteOwlDave.github.io/
- https://github.com/NyteOwlDave?tab=repositories

*/

