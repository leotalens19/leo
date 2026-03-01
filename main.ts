function startstage () {
	
}
info.setScore(0)
tiles.setCurrentTilemap(tilemap`nivel3`)
let pac_man = sprites.create(assets.image`pacman-izq`, SpriteKind.Player)
scene.cameraFollowSprite(pac_man)
