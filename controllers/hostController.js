
const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
  res.render("host/edit-home", {
    pageTitle: "Add Home to Airbnb",
    currentPage: "addHome",
    editing: false,
  });
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === 'true';

  Home.findById(homeId, home =>{
    if(!home){
      console.log("Home is not found for editing.");
      return res.redirect("/host/host-home-list");
    }
    console.log(homeId, editing, home);
    res.render("host/edit-home", {
    pageTitle: "Edit your Home",
    currentPage: "host-homes",
    editing: editing,
      home: home,
  });
  });
};


exports.getHostHomes = (req, res, next) => {
  Home.fetchAll((registeredHomes) => {
    res.render("host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes List",
      currentPath: "host-homes"
    });
  });
};



exports.postAddHome = (req, res, next) => {
  const home = new Home(
    null,
    req.body.houseName,
    req.body.location,
    req.body.price,
    req.body.image,
    req.body.ratings,
    req.body.bedrooms,
    req.body.description
  );

  home.save((error) => {
    if (error) {
      console.error("Error Saving Home:", error);
      return res.status(500).send("Unable to save home");
    }

    res.render("host/homeAdded", {
      pageTitle: "Home Added Successfully",
      currentPage: "homeAdded",
    });
  });
};


exports.postEditHome = (req, res, next) => {
  const home = new Home(
    req.body.id,
    req.body.houseName,
    req.body.location,
    req.body.price,
    req.body.image,
    req.body.ratings,
    req.body.bedrooms,
    req.body.description
  );

  home.save((error) => {
    if (error) {
      console.error("Error Updating Home:", error);
      return res.status(500).send("Unable to update home");
    }

    res.redirect("/host/host-home-list");
  });
};

exports.postDeleteHome = (req, res, next) => {
 const homeId = req.params.homeId;
 console.log("Came to Delete",homeId);
 Home.deleteById(homeId, error =>{
  if(error){
    console.error("Error while deleting home:", error);
    return res.status(500).send("Unable to delete home");
  }
  res.redirect("/host/host-home-list");
 })
};
