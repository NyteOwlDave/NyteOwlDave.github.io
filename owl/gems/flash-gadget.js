
/*
    Owl Gem Collection
    flash-gadget.js
    flash-gadget.css
*/


// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

function flash_gadget( ge ) {
    function note( s ) {
        console . debug( s );
    }
    function stop () {
        const ops = ( flash_gadget );
        const id = ( ops . timer );
        if ( null !== id ) {
            clearInterval( id );
            ops . id = ( null );
        }
        const ge = ( ops . target );
        if ( ge instanceof HTMLElement ) {
            ge . classList . remove( "flashing" );
            note( "Gadget Flash Finished");
        }
    }
    function start( ge ) {
        stop();
        const ops = ( flash_gadget );
        ops . target = ( ge );
        ge . classList . add( "flashing" );
        ops . timer = setTimeout( stop, 900 );
        note( "Gadget Flash Started");
    }
    if ( ge instanceof HTMLElement ) {
        start( ge );
    } else {
        throw new Error( "Expected : Gadget Reference" );
    }
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

; ( ( ops ) => {

ops . timer  = ( null );
ops . target = ( null );
ops . title  = ( "Flash Gadget" );
ops . tikey  = ( "4c334adc-fcbe-11f1-a3c2-9b88829eb90e" );

console . info( "Initialized : " + ops . title );

} )
( flash_gadget )
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

;
; console . info( "Installed : Flash Gadget" )
;

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
