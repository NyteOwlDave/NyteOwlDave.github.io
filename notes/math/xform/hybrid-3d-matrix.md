<style>
@import url("http://dave-tower/arwen/theme/arwen.css");
</style>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<h3> 3D Graphics Series </h3>

----------------------------------------------------------------

# Hybrid 3D Matrix

----------------------------------------------------------------

## Identity Matrix

----------------------------------------------------------------

<pre>

function MtxIdentity() {
	const t = [ 0, 0, 0 ];
	const m = [
	  [ 1, 0, 0 ]
	  [ 0, 1, 0 ]
	  [ 0, 0, 1 ]
	];
	return { m, t };
}

</pre>

----------------------------------------------------------------

## Matrix Copy

----------------------------------------------------------------

<pre>

function MtxMul( mtx_in, mtx_out ) {
	int i, j;
	for( i = 0; i < 3; i += 1 ) {
		for( j = 0; j < 3; j += 1 ) {
			mtx_out . m[ i ][ j ] = (
				mtx_in . m[ i ][ j ]
			)
		}
		mtx_out . t[ i ] = mtx_in . t[ i ];
	}
}
</pre>

----------------------------------------------------------------

## Matrix Multiply

----------------------------------------------------------------

<pre>

function MtxMul( mtx1, mtx2, mtx_out ) {
	int i, j, m = [[],[],[]], t=[];
	for( i = 0; i < 3; i += 1 ) {
		for( j = 0; j < 3; j += 1 ) {
			m[ i ][ j ] = (
				  ( mtx1 . m[ 0 ][ j ] * mtx2 . m[ i ][ 0 ] )
			 	+ ( mtx1 . m[ 1 ][ j ] * mtx2 . m[ i ][ 1 ] )
				+ ( mtx1 . m[ 2 ][ j ] * mtx2 . m[ i ][ 2 ] )
			);
		}
		t[ i ] = (
			  ( mtx1 . t[ 0 ] * mtx2 . m[ i ][ 0 ] )
	      	+ ( mtx1 . t[ 1 ] * mtx2 . m[ i ][ 1 ] )
	      	+ ( mtx1 . t[ 2 ] * mtx2 . m[ i ][ 2 ] )
	      	+ ( mtx2 . t[ i ] )
		);
	}
	MtxCopy( { m, t }, mtx_out );
}

</pre>

----------------------------------------------------------------

# Related Links

> [NCS Tutorials](http://dave-tower/rtj/rt-tutorials.html)
> [Tower Edition](http://dave-tower/app/morpheus/notes/math/xform/hybrid-3d-matrix.html)
> [Rotation in 3D](./rotate-3d.html)
> [Rodriquez Matrix](./rodriguez-mtx.html)

----------------------------------------------------------------

<script>
; doc = ( document )
; doc . title = "Hybrid 3D Matrix";
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

