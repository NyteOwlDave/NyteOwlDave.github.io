
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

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

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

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


// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

function testRodriquezMatrix() {

	const axis =;
	const angle = Math.PI / 2; // 90 degrees
	const point =;

	const rotMatrix = createRotationMatrix(axis, angle);
	const rotatedPoint = multiplyMatrixVector(rotMatrix, point);

	console.log(rotatedPoint); // [0, 1, 0] (within floating-point precision)

}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~


