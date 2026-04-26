//デバッグのフラグ
const DEBUG = false;

let drawCount=0;
let fps = 0;
let lastTime = Date.now();

//画面サイズ
const SCREEN_W = 320;
const SCREEN_H = 320;

//ゲームスタート
let gameStart = false;

//キャンバスサイズ
const CANVAS_W = SCREEN_W * 2;
const CANVAS_H = SCREEN_H * 2;

//スムージング
const SMOOTHING = false;

//ゲームスピード
const GAME_SPEED = 1000 / 60;

//フィールドサイズ
const FIELD_W = SCREEN_W + 120;
const FIELD_H = SCREEN_H + 40;

//星の数
const STAR_MAX = 300;

//ゲームオーバーフラグ
let gameOver = false;
let score = 0;

let bossHP = 0;
let bossMHP = 0;

//キャンバス
let can = document.getElementById("can");
let con = can.getContext("2d");
can.width = CANVAS_W;
can.height = CANVAS_H;
con.mozimageSmoothingEnabled = SMOOTHING;
con.webkitimageSmoothingEnabled = SMOOTHING;
con.msimageSmoothingEnabled = SMOOTHING;
con.imageSmoothingEnabled = SMOOTHING;
con.font="20px 'Impact'";

//フィールド（仮想画面）
let vcan = document.createElement("canvas");
let vcon = vcan.getContext("2d");
vcan.width = FIELD_W;
vcan.height = FIELD_H;
vcon.font="12px 'Impact'";

//カメラの座標
let camera_x = 0;
let camera_y = 0;

//星の実体
let star = [];

let key = [];

let teki = [];
let tama = [];
let teta = [];
let expl = [];
let item = [];
//teki[0] = new Teki( 20, 200<<8, 200<<8, 0, 0);

let jiki = new Jiki();

//音関数
function Sound(efec){
    if(!efec)return;
    let s = efec.cloneNode(); // 元の音源をコピーする
    s.volume = 0.5;                // 音量はここで調整（0.0 〜 1.0）
    s.play();                      // コピーした音を再生する
}

//ファイルを読み込み
let spriteimage = new Image();
spriteimage.src = "sprite.png";

//ゲーム初期化
function gameInit() {
    for (let i = 0; i < STAR_MAX; i++) {
        star[i] = new Star();
    }
    setInterval(gameLoop, GAME_SPEED);
    //requestAnimetionFrame

     drawStart();
}


const startAction = () => {
    if (!gameStart) {
    gameStart = true;
    }
}

function updateObj( obj ){
    for(let i = obj.length - 1; i >= 0; i--){
    obj[i].update();
        if(obj[i].kill)obj.splice( i, 1 );
    }
}

function drawObj( obj ){
    for(let i = 0; i < obj.length; i++){
    obj[i].draw();
    }
}

//移動の処理
function updateAll(){
 //移動の処理
    updateObj( star );
    updateObj( tama );
    updateObj( teta );

    if(!gameOver)jiki.update();

    updateObj( teki );
    updateObj( expl );
    updateObj( item );
}

//描画の処理
function drawAll(){
    //描画の処理
    vcon.fillStyle = (jiki.damage)?"red" : "black";
    vcon.fillRect(camera_x, camera_y, SCREEN_W, SCREEN_H);
    drawObj( star );
    drawObj( tama );

    if(!gameOver)jiki.draw();

    drawObj( teki );
    drawObj( expl );
    drawObj( item );
    drawObj( teta );

    //自機の範囲 0 ~ FIELD_W
    //カメラの範囲 0 ~ FIELD_W-SCREEN_W
    camera_x = Math.floor((jiki.x >> 8) / FIELD_W * (FIELD_W - SCREEN_W));
    camera_y = Math.floor((jiki.y >> 8) / FIELD_H * (FIELD_H - SCREEN_H));

    //ボスのHPを表示する
    if( bossHP > 0 ) {
        let sz = (SCREEN_W - 20) * bossHP / bossMHP;
        let sz2 = (SCREEN_W - 20);

        vcon.fillStyle = "rgba(255, 0, 0, 0.5)";
        vcon.fillRect(camera_x + 10, camera_y + 10, sz, 10);
        vcon.strokeStyle = "rgba(255, 0, 0, 0.9)";
        vcon.strokeRect(camera_x + 10, camera_y + 10, sz2, 10);
    }

    //自機のHPを表示する
    if( jiki.hp > 0 ) {
        let sz = (SCREEN_W - 20) * jiki.hp / jiki.mhp;
        let sz2 = (SCREEN_W - 20);

        vcon.fillStyle = "rgba(0, 0, 255, 0.5)";
        vcon.fillRect(camera_x + 10, camera_y + SCREEN_H - 14, sz, 10);
        vcon.strokeStyle = "rgba(0, 0, 255, 0.9)";
        vcon.strokeRect(camera_x + 10, camera_y + SCREEN_H - 14, sz2, 10);
    }

    //スコア表示
    vcon.fillStyle = "white";
    vcon.fillText("SCORE" + score, camera_x + 10, camera_y + 14);

    //仮想画面から実際のキャンバスにコピー
    con.drawImage(vcan, camera_x , camera_y,SCREEN_W, SCREEN_H,
    0,0,CANVAS_W,CANVAS_H);
}

//情報の表示
function putInfo(){

        con.fillStyle = "white";

        if( gameOver ){
        let s = "GAME OVER";
        let w = con.measureText(s).width;
        let x = CANVAS_W / 2 - w / 2;
        let y = CANVAS_H / 2 - 20;
        con.fillText(s, x, y);
         s = "Push 'R' key to restart !";
         w = con.measureText(s).width;
         x = CANVAS_W / 2 - w / 2;
         y = CANVAS_H / 2 - 20 + 20;
        con.fillText(s, x, y);
        }

    if(DEBUG){
        drawCount++;
        if( lastTime + 1000 <= Date.now() ){
            fps = drawCount;
            drawCount = 0;
            lastTime = Date.now();
        }


        con.fillText("FPS:"+fps, 20, 20);
        con.fillText("Tama:"+tama.length, 20, 40);
        con.fillText("Teki:"+teki.length, 20, 60);
        con.fillText("Teta:"+teta.length, 20, 80);
        con.fillText("Expl:"+expl.length, 20, 100);
        con.fillText("X:"+(jiki.x>>8), 20, 120);
        con.fillText("Y:"+(jiki.y>>8), 20, 140);
        con.fillText("HP:"+jiki.hp, 20, 160);
        con.fillText("COUNT:"+gameCount, 20, 180);
        con.fillText("WAVE:"+gameWave + 1, 20, 200);
        con.fillText("ROUND:"+gameWave + 1, 20, 220);
    }
}

let gameCount = 0;
let gameWave  = 0;
let gmeRound = 1;

let starSpeed = 100;
let starSpeedReq = 100;

let bgmStarted = false; // 二重再生防止フラグ

//ゲームループ
function gameLoop(){

    if(!gameStart){
        drawStart();
        return0;
    }

    gameCount++;
    if( starSpeed > starSpeedReq )starSpeed--;
    if( starSpeed < starSpeedReq )starSpeed++;

    if( gameWave  == 0 ){

    if (!bgmStarted && (key[32] || key[37] || key[38] || key[39] || key[40])) {
        bgm_wave0.play().then(() => {
            bgmStarted = true;
        }).catch(e => {
        });
    }

        if( rand( 0,15 ) == 1){
        teki.push( new Teki( 0, rand(0,FIELD_W<<8), 0, 0, rand(300, 1200)));
    }
    if( gameCount > 60 * 20 ){
        gameWave++;
        gameCount = 0;
        starSpeedReq = 200;
        bgmStarted = false;
        bgm_wave0.pause();
    }
    if( gameOver )bgm_wave0.pause();
}

else if( gameWave  == 1 ){

    if (!bgmStarted && (key[32] || key[37] || key[38] || key[39] || key[40])) {
        bgm_wave1.play().then(() => {
            bgmStarted = true;
        }).catch(e => {
        });
    }

        if( rand( 0,5 ) == 1){
        teki.push( new Teki( 1, rand(0,FIELD_W<<8), 0, 0, rand(300, 1200)));
    }
    if( gameCount > 60 * 20 ){
        gameWave++;
        gameCount = 0;
        starSpeedReq = 100;
        bgmStarted = false;
        bgm_wave1.pause();
    }
    if( gameOver )bgm_wave1.pause();
}

else if( gameWave  == 2 ){

    if (!bgmStarted && (key[32] || key[37] || key[38] || key[39] || key[40])) {
        bgm_wave2.play().then(() => {
            bgmStarted = true;
        }).catch(e => {
        });
    }

        if( rand( 0,10 ) == 1){
            let r = rand(0,1);
        teki.push( new Teki( r, rand(0,FIELD_W<<8), 0, 0, rand(300, 1200)));
    }
    if( gameCount > 60 * 20 ){
        gameWave++;
        gameCount = 0;
        starSpeedReq = 600;
        bgmStarted = false;
        bgm_wave2.pause();

    }
    if( gameOver )bgm_wave2.pause();
}
else if( gameWave  == 3 ){

    if (!bgmStarted && (key[32] || key[37] || key[38] || key[39] || key[40])) {
        bgm_wave3.play().then(() => {
            bgmStarted = true;
        }).catch(e => {
        });
    }

    if( gameCount == 1)
        teki.push( new Teki( 2, (FIELD_W / 2)<<8, -(34<<8), 0, 200));

        if( teki.length == 0 && teta.length == 0){
            gameWave = 0;
            gameCount = 0;
            gameRound++;
            starSpeedReq = 100;
            bgmStarted = false;
            bgm_wave3.pause();
        }
        if( gameOver )bgm_wave3.pause();
}



    updateAll();
    drawAll();
    putInfo();
}

//スタート画面表示
function drawStart(){
vcon.fillStyle= "black";
vcon.fillRect(0, 0, SCREEN_W, SCREEN_H);
vcon.font="20px 'Impact'";
vcon.fillStyle= "white";
vcon.fillText("爽快シューティングゲーム！！！", SCREEN_W / 2 - 150, SCREEN_H / 2);
vcon.fillStyle= "yellow";
vcon.fillText("enter to start", SCREEN_W / 2 - 150, SCREEN_H / 2 - 40);
vcon.font="20px 'Impact'";
vcon.fillStyle= "white";
vcon.fillText("SPACE:銃を発射", SCREEN_W / 2, SCREEN_H / 2 + 60);
vcon.fillText("↑↓→←:移動", SCREEN_W / 2, SCREEN_H / 2 + 80);

con.drawImage(vcan, 0, 0, SCREEN_W, SCREEN_H, 0, 0, CANVAS_W, CANVAS_H);
}

//オンロードでゲーム開始
window.onload = function () {
    gameInit();
    }
    //teki.push( new Teki( 2, (FIELD_W / 2)<<8, 0, 0, 200));

    window.addEventListener('keydown', (e) => {
        if (e.keyCode == 13) startAction();
    });
    window.addEventListener('keyup', (e) => {
        key[e.keyCode] = false;
    });

    const btnUp    = document.getElementById('btn-up');
    const btnDown  = document.getElementById('btn-down');
    const btnLeft  = document.getElementById('btn-left');
    const btnRight = document.getElementById('btn-right');
    const btnShot  = document.getElementById('btn-shot');

    // 2. タップイベントの登録関数（ON/OFFの共通処理）
    function setupVirtualBtn(element, keyCode) {
        // 画面に触れた時（ON）
        element.addEventListener('touchstart', (e) => {
            e.preventDefault(); // ブラウザのスクロール等を防ぐ
            key[keyCode] = true;
            if (!gameStart) startAction(); // 開始前なら開始
        });
        // 指が離れた時（OFF）
        element.addEventListener('touchend', (e) => {
            e.preventDefault();
            key[keyCode] = false;
        });
        // 指がボタンの外にズレた時（OFF）
        element.addEventListener('touchcancel', (e) => {
            e.preventDefault();
            key[keyCode] = false;
        });
    }

    // 3. 各ボタンにキーコード（PCと同じもの）を割り当てる
    setupVirtualBtn(btnUp,    38); // 上
    setupVirtualBtn(btnDown,  40); // 下
    setupVirtualBtn(btnLeft,  37); // 左
    setupVirtualBtn(btnRight, 39); // 右
    setupVirtualBtn(btnShot,  32); // スペース

