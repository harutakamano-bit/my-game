//敵マスター
class TekiMaster{
    constructor( tnum, r, hp, score, ){
        this.tnum = tnum;
        this.r = r;
        this.hp = hp;
        this.score = score;
    }
}

//スプライトクラス
class Sprite {
    constructor(x, y, w, h) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
    }
}

let tekiMaster = [
    new TekiMaster( 0, 10, 20, 100), //0.青ひよこ
    new TekiMaster( 1, 10, 1, 100), //1.黄色ひよこ
    new TekiMaster( 2, 34, 5000, 10000), //2.ボス
    new TekiMaster( 3, 10, 1, 10), //3.ボスの手した
]

//スプライト
let sprite = [
    new Sprite(1, 0, 23, 45),   //0 自機　左２
    new Sprite(26, 0, 35, 45),  //1 自機　左１
    new Sprite(63, 0, 45, 45),  //2 自機　正面
    new Sprite(110, 0, 35, 45), //3 自機　右１
    new Sprite(146, 0, 21, 45),  //4 自機　右２

    new Sprite(1, 55, 3, 7),  //5 弾１
    new Sprite(5, 55, 6, 5),  //6 弾２

    new Sprite(34, 193, 3, 3),  //7 爆発１
    new Sprite(65, 194, 4, 4),  //8 爆発２
    new Sprite(97, 192, 5, 5),  //9 爆発３
    new Sprite(108, 197, 6, 6),  //10 爆発３
    new Sprite(118, 196, 7, 7),  //11 爆発３
    new Sprite(126, 196, 8, 8),  //12 爆発３
    new Sprite(138, 196, 9, 9),  //13 爆発３
    new Sprite(34, 207, 9, 9),  //14 爆発３
    new Sprite(44, 207, 9, 9),  //15 爆発３
    new Sprite(54, 207, 9, 9),  //16 爆発３
    new Sprite(64, 207, 9, 9),  //17 爆発３
    new Sprite(74, 207, 9, 9),  //18 爆発３
    new Sprite(84, 207, 9, 9),  //19 爆発３
    new Sprite(94, 207, 9, 9),  //20 爆発３
    new Sprite(104, 207, 9, 9),  //21 爆発３
    new Sprite(114, 207, 9, 9),  //22 爆発３

    new Sprite(9, 68, 24, 27),  //23 黄色ひよこ１
    new Sprite(41, 68, 24, 27),  //24 黄色ひよこ2
    new Sprite(73, 68, 24, 27),  //25 黄色ひよこ3
    new Sprite(105, 68, 24, 27),  //26 黄色ひよこ4
    new Sprite(138, 68, 24, 27),  //27 黄色ひよこ5

    new Sprite(9, 101, 24, 26),  //28 ピンクひよこ１
    new Sprite(41, 101, 24, 26),  //29 ピンクひよこ2
    new Sprite(73, 101, 24, 26),  //30 ピンクひよこ3
    new Sprite(105, 101, 24, 26),  //31 ピンクひよこ4
    new Sprite(138, 98, 24, 29),  //32 ピンクひよこ5

    new Sprite(9, 162, 24, 29),  //33 青ひよこ１
    new Sprite(41, 162, 24, 29),  //34 青ひよこ２
    new Sprite(73, 162, 24, 29),  //35 青ひよこ３
    new Sprite(105, 162, 24, 29),  //36 青ひよこ４
    new Sprite(138, 161, 24, 30),  //37 青ひよこ５

    new Sprite(5, 46, 13, 5),  //38 噴射１
    new Sprite(34, 46, 19, 5),  //39 噴射２
    new Sprite(76, 46, 20, 5),  //40 噴射３
    new Sprite(119, 46, 19, 5),  //41 噴射４
    new Sprite(152, 46, 13, 5),  //42 噴射５

    new Sprite(50, 224, 67, 58), //43ボス

    new Sprite(180, 146, 19, 25),//44回復
];