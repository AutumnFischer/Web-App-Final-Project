import 'pixi.js/unsafe-eval';
import { Application, Assets, Graphics, Sprite, Text } from 'pixi.js';
import { GifSprite } from 'pixi.js/gif';

export async function createGame() {
  const browserWindow = globalThis.window;
  if (!browserWindow) return null;

  const app = new Application();
  await app.init({ width: 1000, height: 600, background: '#484375' });

  let score = 0;

  //create player and grave sprites
  let walkSource = await Assets.load('/assets/img/walk.gif');

  let grave1 = await Assets.load('/assets/img/grave.png');
  let grave2 = await Assets.load('/assets/img/grave2.png');
  let grave3 = await Assets.load('/assets/img/grave3.png');
  let coin = await Assets.load('/assets/img/coin.png');

  const player = new GifSprite(walkSource)
  player.anchor.set(0.5, 1);
  player.width = 60;
  player.height = 105;
  player.position.set(200, 450);
  app.stage.addChild(player);
  player.stop();


  //create ground
  const grass = new Graphics()
    .rect(0, 450, 1000, 200)
    .fill('#21443B')
  app.stage.addChild(grass);

  const grassBorder = new Graphics()
    .rect(0, 450, 1000, 5)
    .fill('#000000')
  app.stage.addChild(grassBorder);


  //score tracker
  const scoreText = new Text({
    text: `Score: ${score}`,
    style: { fill: '#000000', fontSize: 35 },
  });
  scoreText.position.set(10, 5);
  app.stage.addChild(scoreText);


  //game state
  let lose = true;


  //declare jump variables
  let moveY = 0;
  const groundY = 450;
  const gravity = 0.6;
  const force = -15;
  let isGrounded = true;
  let speed = 5;


  //create grave obstacles
  const grave1Sprite = new Sprite(grave1);
  grave1Sprite.anchor.set(0.5, 1);
  grave1Sprite.position.set(app.screen.width, 455);
  app.stage.addChild(grave1Sprite);

  const grave2Sprite = new Sprite(grave2);
  grave2Sprite.anchor.set(0.5, 1);
  grave2Sprite.position.set(app.screen.width + 200, 455);
  app.stage.addChild(grave2Sprite);

  const grave3Sprite = new Sprite(grave3);
  grave3Sprite.anchor.set(0.5, 1);
  grave3Sprite.position.set(app.screen.width + 500, 455);
  app.stage.addChild(grave3Sprite);

  let graveArray = [grave1Sprite, grave2Sprite, grave3Sprite];

  const coinSprite = new Sprite(coin);
  coinSprite.anchor.set(0.5, 1);
  coinSprite.position.set(app.screen.width, 400);
  app.stage.addChild(coinSprite);

  //grave variables
  const minGap = 350;
  const extraGap = 350;
  const randomGap = () => minGap + Math.random() * extraGap;


  //give each grave a random texture
  const graveTextures = [grave1, grave2, grave3];
  const randomTexture = () =>
    graveTextures[Math.floor(Math.random() * graveTextures.length)];


  // random starting positions
  let startX = app.screen.width;
  for (const grave of graveArray) {
    grave.x = startX;
    startX += randomGap();
  }


  const coinSpace = 60;

  const overlaps = (grave, x) =>
    Math.abs(grave.x - x) < (grave.width + coinSprite.width) / 2 + coinSpace;

  function spawnCoin() {
    let x = app.screen.width + 100 + Math.random() * 900;

    while (graveArray.some((grave) => overlaps(grave, x))) {
      x += 10;
    }

    coinSprite.x = x;
  }

  spawnCoin();


  //jump only if the player is on the ground
  function Jump() {
    if (isGrounded) {
      moveY = force;
      isGrounded = false;
    }
  }


  //listen for spacebar press
  const handleKeyDown = (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (!e.repeat) {
        Jump();
      }
    }
  };

  browserWindow.addEventListener('keydown', handleKeyDown);

  const destroyApp = app.destroy.bind(app);
  app.destroy = (...args) => {
    browserWindow.removeEventListener('keydown', handleKeyDown);
    destroyApp(...args);
  };


  //add play again button 
  const playAgain = new Graphics()
    .roundRect(350, 225, 300, 75, 5)
    .fill('#8783d7')
    .stroke({ width: 5, color: '#000000' })

  const playAgainText = new Text({
    text: 'Play Again',
    style: { fill: '#000000', fontSize: 30 },
  });
  playAgainText.anchor.set(0.5);
  playAgainText.position.set(500, 267);
  playAgain.addChild(playAgainText);

  playAgain.eventMode = 'static';
  playAgain.cursor = 'pointer';
  playAgain.visible = false;
  app.stage.addChild(playAgain);

  playAgain.on('pointertap', () => {
    //reset the player
    player.y = groundY;
    moveY = 0;
    isGrounded = true;
    player.play();

    //reset the graves
    let resetX = app.screen.width;
    for (const grave of graveArray) {
      grave.x = resetX;
      resetX += randomGap();
    }

    //reset score and speed
    score = 0;
    speed = 5;

    spawnCoin();

    //restart game
    playAgain.visible = false;
    lose = false;

    hasContinued = false;
    continueButton.visible = false;
  });


  //continue button
  let hasContinued = false;

  const continueButton = new Graphics()
    .roundRect(350, 320, 300, 75, 5)
    .fill('#e0b84c')
    .stroke({ width: 5, color: '#000000' });

  const continueText = new Text({
    text: 'Watch an Ad to Continue?',
    style: { fill: '#000000', fontSize: 26 },
  });
  continueText.anchor.set(0.5);
  continueText.position.set(500, 357);
  continueButton.addChild(continueText);

  continueButton.eventMode = 'static';
  continueButton.cursor = 'pointer';
  continueButton.visible = false;
  app.stage.addChild(continueButton);

  continueButton.on('pointertap', () => {
    hasContinued = true;

    player.y = groundY;
    moveY = 0;
    isGrounded = true;
    player.play();

    //move graves off screen
    let resetX = app.screen.width;
    for (const grave of graveArray) {
      grave.x = resetX;
      resetX += randomGap();
    }
    spawnCoin();

    continueButton.visible = false;
    playAgain.visible = false;
    lose = false;
  });

  //start button
  const start = new Graphics()
    .roundRect(350, 225, 300, 75, 5)
    .fill('#6e6bb3')
    .stroke({ width: 5, color: '#000000' })

  const startText = new Text({
    text: 'Start Game',
    style: { fill: '#000000', fontSize: 30 },
  });
  startText.anchor.set(0.5);
  startText.position.set(500, 267);
  start.addChild(startText);

  start.eventMode = 'static';
  start.cursor = 'pointer';
  start.visible = true;
  app.stage.addChild(start);

  start.on('pointertap', () => {
    lose = false;
    start.visible = false;
    player.play();
  });


  //game loop
  app.ticker.add((ticker) => {
    if (!lose) {

      if (score > 500) {
        speed = score / 1000 + 5;
      }


      const dt = ticker.deltaTime;

      //jump code
      moveY += gravity * dt;
      player.y += moveY * dt;

      if (player.y >= groundY) {
        player.y = groundY;
        moveY = 0;
        isGrounded = true;
      }

      //update and loop graves
      for (const grave of graveArray) {
        grave.x -= speed * dt;

        if (grave.x + grave.width / 2 < 0) {
          const furthestX = Math.max(app.screen.width, ...graveArray.map((g) => g.x));
          grave.texture = randomTexture();
          grave.x = furthestX + randomGap();

          while (overlaps(grave, coinSprite.x)) {
            grave.x += 10;
          }
        }



        //check grave collision
        const padding = 10;

        if (Math.abs(grave.x - player.x) < (grave.width + player.width) / 2 - padding) {
          if (player.y > grave.y - grave.height + padding) {
            lose = true;
            player.stop();
            playAgain.visible = true;
            continueButton.visible = !hasContinued;

            //send score to check if its a high score
            fetch('/highscores', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ score: Math.round(score) }),
            }).catch((err) => console.log(err));
          }
        }
      }


      //move coin, check coin collision
      coinSprite.x -= speed * dt;

      if (coinSprite.x + coinSprite.width / 2 < 0) {
        spawnCoin();
      }

      const coinPadding = 5;

      if (Math.abs(coinSprite.x - player.x) < (coinSprite.width + player.width) / 2 - coinPadding) {
        if (player.y > coinSprite.y - coinSprite.height + coinPadding) {
          score += 50;
          spawnCoin();
        }
      }



      score += 0.1;

      scoreText.text = `Score: ${Math.round(score)}`;
    }
  });

  return app;

}