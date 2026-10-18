// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile6 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile9 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile4 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile5 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile7 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile8 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile10 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile11 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile12 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile13 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "nivel3":
            case "nivel3":return tiles.createTilemap(hex`15001500010101010103010101010101010101020101010101040505050505050505050505050505050505050504010501050105010501010501010501050105010501010501050105010501010501010501050105010501010505050105010501010501010501050105050501010505050105050501010501010505050105050501010501050105050501010501010505050105010501010501050105010505050505050501050505010501010501050505010501010801010501050505010501010501050505010501000000010501050505010501010501050105010501000000010501050105010501010501010105010501000900010501050101010501010505050505070501010101010507050505050501010201010105050505050a05050505050101010301010101010105010501010501010501050101010101010505050505010501010501010501050505050501010505050505010501010501010501050505050501010501010105010501010501010501050101010501010501010105010501010501010501060101010501020505050505050505050505050505050505050503010101010101010101010101010101010101010101`, img`
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
.....................
`, [myTiles.transparency16,myTiles.tile1,myTiles.tile2,myTiles.tile3,myTiles.tile4,myTiles.tile5,myTiles.tile6,myTiles.tile7,myTiles.tile8,myTiles.tile11,myTiles.tile12], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "baseTransparency16":
            case "transparency16":return transparency16;
            case "cubo-azul":
            case "tile1":return tile1;
            case "cubo-blanco":
            case "tile6":return tile6;
            case "miMosaico5":
            case "tile9":return tile9;
            case "cubo-verde":
            case "tile2":return tile2;
            case "cubo-morado":
            case "tile3":return tile3;
            case "cubo-rosa":
            case "tile4":return tile4;
            case "cubo-blanco0":
            case "tile5":return tile5;
            case "cubo-naranga":
            case "tile7":return tile7;
            case "cubo-naranga0":
            case "tile8":return tile8;
            case "miMosaico":
            case "tile10":return tile10;
            case "cubo-rogo":
            case "tile11":return tile11;
            case "cubo-amarillo":
            case "tile12":return tile12;
            case "myTile":
            case "tile13":return tile13;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
