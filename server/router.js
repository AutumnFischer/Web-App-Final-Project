const controllers = require('./controllers');
const mid = require('./middleware');

const router = (app) => {

    app.get('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);
    app.post('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.login);

    app.post('/signup', mid.requiresSecure, mid.requiresLogout, controllers.Account.signup);

    app.get('/logout', mid.requiresLogin, controllers.Account.logout);

    app.get('/game', mid.requiresSecure, mid.requiresLogin, controllers.Game.gamePage);

    app.get('/', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);

    app.get('/highscores', mid.requiresSecure, mid.requiresLogin, controllers.Scoreboard.getHighscorePage);
    app.post('/highscores', mid.requiresSecure, mid.requiresLogin, controllers.Scoreboard.submitHighscore);
    app.get('/getHighscores', mid.requiresSecure, mid.requiresLogin, controllers.Scoreboard.getHighscores);

    app.post('/changePassword', mid.requiresSecure, mid.requiresLogin, controllers.Account.changePassword);

    app.get('/account', mid.requiresSecure, mid.requiresLogin, controllers.Account.accountPage);
    app.get('/getAccount', mid.requiresSecure, mid.requiresLogin, controllers.Account.getAccountInfo);

    app.use((req, res) => res.status(404).render('notFound'));
};

module.exports = router;
