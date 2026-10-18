function startGhost () {
    ghostred = sprites.create(assets.image`fantasma-rojo`, SpriteKind.Player)
    scene.placeOnRandomTile(ghostred, 2)
    ghostred.setVelocity(0, -61)
    pause(2000)
    scene.setTile(9, img`
        . 8 8 8 8 8 8 8 8 8 8 8 8 8 8 . 
        . 8 8 8 8 8 8 8 8 8 8 8 8 8 8 . 
        . 8 8 8 8 8 8 8 8 8 8 8 8 8 8 . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, true)
    ghostGreen = sprites.create(assets.image`fantasma-verde`, SpriteKind.Player)
    tiles.placeOnTile(ghostGreen, tiles.getTileLocation(19, 1))
    ghostGreen.setVelocity(-35, 0)
    GhostOrange = sprites.create(assets.image`fantasma-Orange`, SpriteKind.Player)
    tiles.placeOnTile(GhostOrange, tiles.getTileLocation(5, 12))
    GhostOrange.setVelocity(0, -35)
    GhostPinK = sprites.create(assets.image`fantasma-Pink`, SpriteKind.Player)
    tiles.placeOnTile(GhostPinK, tiles.getTileLocation(19, 19))
    GhostPinK.setVelocity(-35, 0)
}
/**
 */
function startAnimation () {
	
}
let GhostPinK: Sprite = null
let GhostOrange: Sprite = null
let ghostGreen: Sprite = null
let ghostred: Sprite = null
info.setScore(1)
tiles.setCurrentTilemap(tilemap`nivel3`)
let pac_man = sprites.create(assets.image`pacman-arriba`, SpriteKind.Player)
scene.cameraFollowSprite(pac_man)
