
const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');

const homeDataPath = path.join(rootDir, 'data', 'homes.json');

module.exports = class Home {
    constructor(id, houseName, location, price, image, ratings, bedrooms, description) {
        this.id = id;
        this.houseName = houseName;
        this.location = location;
        this.price = price;
        this.image = image;
        this.ratings = ratings;
        this.bedrooms = bedrooms;
        this.description = description;
    }

    save(callback) {
        Home.fetchAll(registeredHomes => {

            if (this.id) {
                registeredHomes = registeredHomes.map(home =>
                    home.id === this.id ? this : home
                );
            } else {
                this.id = Math.random().toString();
                registeredHomes.push(this);
            }

            fs.writeFile(
                homeDataPath,
                JSON.stringify(registeredHomes, null, 2),
                error => {
                    if (error) {
                        console.error('File Writing Error:', error);
                    } else {
                        console.log('Home saved successfully!');
                    }

                    if (callback) callback(error);
                }
            );
        });
    }

    static fetchAll(callback) {
        fs.readFile(homeDataPath, (err, data) => {
            if (err) {
                if (err.code !== 'ENOENT') {
                    console.error('File Reading Error:', err);
                }
                return callback([]);
            }

            try {
                callback(JSON.parse(data));
            } catch (error) {
                console.error('JSON Parsing Error:', error);
                callback([]);
            }
        });
    }

    static findById(homeId, callback) {
        this.fetchAll(homes => {
            const homeFound = homes.find(home => home.id === homeId);
            callback(homeFound);
        });
    }

     static deleteById(homeId, callback) {
        this.fetchAll(homes => {
            homes = homes.filter(home => home.id !== homeId);

            fs.writeFile(homeDataPath, JSON.stringify(homes), error =>{
                Favourite.deleteById(homeId, callback);
            });
        });
    }
};
