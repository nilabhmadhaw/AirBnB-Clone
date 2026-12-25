
const Favourite = require("../models/favourite");
const Home = require("../models/home");


exports.getHomes = (req, res, next) => {
  Home.fetchAll((registerdHomes) => {
    res.render("store/home-list", {
      registeredHomes: registerdHomes,
      pageTitle: "Homes List",
      currentPath: "/homes"
    });
  });
};

exports.getIndex = (req, res, next) => {
  Home.fetchAll((registerdHomes) => {
    res.render("store/index-list", {
      registerdHomes: registerdHomes,
      pageTitle: "Airbnb Home",
      currentPath: "/",
    });
  });
};

exports.getmybookings = (req, res, next) => {
    res.render("store/mybookings", {
      pageTitle: "My bookings",
      currentPath: "/mybookings",
    });
};


exports.getfavouriteList = (req, res, next) => {
  Favourite.getFavourites(favourites =>{
        Home.fetchAll((registerdHomes) => {
          const favouriteHomes = registerdHomes.filter(home =>
            favourites.includes(home.id)
          );
        res.render("store/favourite-list", {
            favouriteHomes: favouriteHomes,
            pageTitle: "My Favourites",
            currentPath: "/favourites",
        });
    });
  })
};


exports.postAddToFavourite = (req, res, next) =>{
  Favourite.addToFavourite(req.body.id, error=>{
    if(error){
      console.log("Error while marking")
    }
    res.redirect("/favourites");
  })
  
}

exports.postRemoveFromFavourite= (req, res, next) => {
  const homeId = req.params.homeId;
  Favourite.deleteById(homeId, error =>{
    if(error){
      console.log('Error while removing from favourite', error);
    }
    res.redirect("/favourites");
  })
};


exports.getHomeDetails = (req, res, next) => {
const homeId = req.params.homeId;
console.log("At home details page",homeId);
Home.findById(homeId,home =>{
  if(!home){
    console.log("Home not found");
    res.redirect("/homes");
  }
  else{
      console.log("Home details found",home);
   res.render("store/home-detail", {
      home: home,
      pageTitle: "Home Detail",
      currentPage: "/Home",
    });
  }
})
};
