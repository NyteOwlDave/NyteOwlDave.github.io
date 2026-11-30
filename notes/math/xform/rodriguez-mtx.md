<style>
@import url("http://dave-tower/arwen/theme/arwen.css");
</style>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

[me-tower]:
<http://dave-tower/rtj/rt-tutorials.html>
"Tower Edition"

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<h3> NCS Tutorials </h3>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

# Rodriguez Rotation Matrix

----------------------------------------------------------------

## AI Overview

To rotate a 3D point or vector by angle ⁠(right-handed rule)
around an arbitrary unit axis⁠ passing through the origin,
use Rodrigues' rotation formula in matrix form:

-------------------------------------------

```
R( U, t ) = I + sin( t )*K + ( 1-cos( t ) ) * K^2
```
-------------------------------------------

### Where

- t is the Angle of Rotation
- U is the Axis Unit Vector
- I is the⁠ identity matrix
- K⁠ is the cross-product matrix u
- K is skew-symmetric

-------------------------------------------

## Matrix K

| # |  A  |  B  |  C  |
|---|-----|-----|-----|
| 1 |  0  | -Uz |  Uy |
| 2 |  Uz |  0  | -Ux |
| 3 | -Uy | Ux  |  0  |

----------------------------------------------------------------

# Step 1 ~ Normalize the Axis U

If your axis vector⁠ is not unit length, divide by its magnitude
before building.

----------------------------------------------------------------

# Step 2 ~ Expanded⁠ Matrix Form

<div center>
 <img id="rodriguez" />
</div>

----------------------------------------------------------------

# Step 3 ~ Axis Not Passing Through the Origin

----------------------------------------------------------------

If the rotation axis passes through some point P, rather than
the origin, combine translation and rotation using⁠ homogeneous
matrices.

----------------------------------------------------------------

- Translate point P to the origin
- Apply the rotation (Matrix U)
- Translate back to P

----------------------------------------------------------------

# Column Vectors

----------------------------------------------------------------

For column vectors⁠, the combined transform is:

<div center>
 <img id="rodriguez-2" />
</div>

----------------------------------------------------------------

# Example Code

----------------------------------------------------------------

```javascript

/**
 * Computes a 3x3 rotation matrix around an arbitrary 3D axis.
 *
 * @param {number[]} axis - [x, y, z] direction vector of the rotation axis.
 * @param {number} angleRad - Right-handed rotation angle in radians.
 * @returns {number[][]} 3x3 rotation matrix in row-major order.
 */
function createRotationMatrix(axis, angleRad) {
  const [vx, vy, vz] = axis;
  const len = Math.hypot(vx, vy, vz);

  if (len === 0) {
    throw new Error("Rotation axis cannot be the zero vector.");
  }

  // Normalize axis to unit vector u
  const ux = vx / len;
  const uy = vy / len;
  const uz = vz / len;

  const c = Math.cos(angleRad);
  const s = Math.sin(angleRad);
  const t = 1 - c;

  return [
    [t * ux * ux + c,      t * ux * uy - s * uz, t * ux * uz + s * uy],
    [t * ux * uy + s * uz, t * uy * uy + c,      t * uy * uz - s * ux],
    [t * ux * uz - s * uy, t * uy * uz + s * ux, t * uz * uz + c     ]
  ];
}

/**
 * Multiplies a 3x3 matrix by a 3D vector.
 *
 * @param {number[][]} m - 3x3 matrix in row-major order.
 * @param {number[]} vec - [x, y, z] vector or point.
 * @returns {number[]} Transformed [x, y, z] vector.
 */
function multiplyMatrixVector(m, vec) {
  const [x, y, z] = vec;
  return [
    m[0][0] * x + m[0][1] * y + m[0][2] * z,
    m[1][0] * x + m[1][1] * y + m[1][2] * z,
    m[2][0] * x + m[2][1] * y + m[2][2] * z
  ];
}

```

----------------------------------------------------------------

## Test Code

```javascript

function testRodriguezMatrix() {

	const axis  = [ 0, 1, 0 ];
	const angle = Math.PI / 2; // 90 degrees
	const point = [ -1, 3, 5 ];

	const rotMatrix = createRotationMatrix( axis, angle );
	const rotatedPoint = multiplyMatrixVector(
		rotMatrix, point
	);

	console.log( rotatedPoint );

}

```

----------------------------------------------------------------

# Further Research

----------------------------------------------------------------

For a full lecture walkthrough of the axis-alignment and
translation steps, see the __Brain Voyager__ article named
__Rotation about an Arbitrary Axis__.

----------------------------------------------------------------

> [Brain Voyager](https://www.brainvoyager.com/bv/doc/UsersGuide/CoordsAndTransforms/SpatialTransformationMatrices.html)

----------------------------------------------------------------

# Related Links

> [NCS Tutorials](http://dave-tower/rtj/rt-tutorials.html)
> [Tower Edition](http://dave-tower/app/morpheus/notes/math/xform/rodriguez-mtx.html)
> [Rotation in 3D](./rotate-3d.html)
> [Hybrid 3D Matrix](./hybrid-3d-matrix.html)

----------------------------------------------------------------

<script>
; mem =( o )=> Object.keys( o || window ).sort()
; iwm = mem()
</script>

<script>
; doc = ( document )
; doc . title = ( "Arbitrary Rotation Matrix" )
</script>

<script>
; psk =( a, b, c )=> ( [ a, b, c ].join( "/" ) )
; ksp =( a, b, c )=> psk( c, b, a );
</script>

<script>
; nop =( o )=>( o )
; str =( s )=> String( s || "" ).trim()
; arr = Array.from( o || [] )
</script>

<script>
; elx =( t )=> ( doc . createElement ( t ) )
; gid =( i )=> ( doc . getElementById( i ) )
</script>

<script>
; gad =( o )=> ( o instanceof HTMLElement )
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function main( event ) {
	try {
		figure( "rodriguez", "rodriguez.png" );
		figure( "rodriguez-2", "rodriguez-2.png" );
	} catch ( e ) {
		alert ( e );
		throw ( e );
	}
}
</script>

<script>
addEventListener( "load", main );
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function stropt( s, t="?" ) {
	s = str( s );
	if ( s ) { return ( s ); }
	t = str( t );
	return ( t || "?" );
}
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

<script>
function figure( id, k, s, p ) {
	let img;
	if ( gad( id ) ) {
		img = ( id );
	} else {
		img = gid( id );
	}
	if (! img ) {
		throw new Error( "Expected IMG or ID" );
	}
	p = stropt( p , "http://dave-tower"    );
	s = stropt( s , "app/morpheus/art/png" );
	k = stropt( k , "favicon.png"          );
	const u = [ p, s, k ].join( "/" );
	img . src = ( u );
}
</script>

<!-- ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ -->

