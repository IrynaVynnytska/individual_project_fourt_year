const boxEl = document.querySelector('#target-cube');

export function getCubePosition() {
    if (!boxEl) return { x: 0, y: 1.5, z: -3 };
        return { ...boxEl.object3D.position };
}

export function setCubePosition(x, y, z) {
    return boxEl.setAttribute('position', { x, y, z });
}

export function setCubeRotation(rx, ry, rz) {
    return boxEl.setAttribute('rotation', { x: rx, y: ry, z: rz });
}

export function getCubeScale() {
    if (!boxEl) return 1;
    return boxEl.object3D.scale.x;
}

export function setCubeScale(s) {
    if (!boxEl) return 1;
    boxEl.setAttribute('scale', { x: s, y: s, z: s });
}

export function setCubeSelected(isSelected) {
    if(!boxEl) return;
    boxEl.setAttribute('color', isSelected ? '#FFC65D' : '#4CC3D9');
}