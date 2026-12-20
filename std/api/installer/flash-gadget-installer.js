/*
    Flash Gadget Installer
    Morpheus Edition
    flash-gadget-installer.js
*/

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

; ( ()=> {

const doc = document;
const gid =( i )=> doc.getElementById( i );
const elx =( t )=> doc.createElement( t );

const flash_script = (
  "https://nyteowldave.github.io/owl/gems/flash-gadget.js"
);

const flash_style = ( `
/* flash-gadget.css */
:root {
    --flash-version : "1.0";
}
@keyframes flasher {
    from {
        opacity   : 0.2;
        transform : scale( 0.5 );
    }
    to {
        opacity   : 1.0;
        transform : scale( 1.0 );
    }
}
.flashing {
    display   : inline-block;
    animation : linear 0.82s flasher forwards;
}
` );

function install_script( url) {
    const se = elx( "SCRIPT" );
    doc . body . appendChild( se );
    se . src = ( url );
    console.info( "Requested : Flash Gadget Gem" );
    return ( se );
};

function create_style( css ) {
    const se = elx( "STYLE" );
    doc . body . appendChild( se );
    se . innerText = ( css );
    console.info( "Created : Flash Gadget Style" );
    return ( se );
}

create_style( flash_style );

install_script( flash_script );

} )( );

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

;
; console.log( `Loaded "flash-gadget-installer.js" API Module` )
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

/*

# Related Files

- flash-gadget.js
- flash-gadget.css
- flash-gadget-installer.js
- install.js

*/

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

