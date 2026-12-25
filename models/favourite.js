const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');

const favouriteDataPath = path.join(rootDir,'data','favourite.json');


module.exports = class Favourite {

    static addToFavourite(homeID,callback){
        Favourite.getFavourites(favourites => {
        if(favourites.includes(homeID)){
            console.log("Home is already marked favourite");
            return callback(null);
        }
        else{
            favourites.push(homeID);
            fs.writeFile(favouriteDataPath, JSON.stringify(favourites),callback);
        }
    });
}

    static getFavourites(callback){
        fs.readFile(favouriteDataPath,(err,data)=>{
            callback(!err ? JSON.parse(data) : []);
            });
    }

    static deleteById(delHomeId, callback) {
        Favourite.getFavourites(homeIds=> {
            homeIds = homeIds.filter(homeId => delHomeId !== homeId);
            fs.writeFile(favouriteDataPath, JSON.stringify(homeIds), callback);
        });
        }
};