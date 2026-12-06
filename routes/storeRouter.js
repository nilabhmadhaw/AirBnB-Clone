const express = require("express");
const storeRouter = express.Router();

const storeController = require("../controllers/storeController");

storeRouter.get('/',storeController.getIndex);
storeRouter.get('/mybookings',storeController.getmybookings);
storeRouter.get('/homes',storeController.getHomes);
storeRouter.get('/favourites',storeController.getfavouriteList);

storeRouter.get('/homes/:homeId',storeController.getHomeDetails);
storeRouter.post('/favourites',storeController.postAddToFavourite);

module.exports = storeRouter;
