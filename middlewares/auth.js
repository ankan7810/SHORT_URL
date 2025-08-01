//explore cookie.com
const { getUser } = require("../service/auth");

// function checkforAuthentication(req,res){
  
// }
async function restrictToLoggedinUserOnly(req, res, next) {
  //is cokkie (name:uid)exists
  const userUid = req.cookies?.uid;
  //if cokkie don't match then redirect to login page.
  if (!userUid) return res.redirect("/login");
  const user = getUser(userUid);
  //if token is not verified(if an attacker try to put wrong cookie) then redirect to login page.
  if (!user) return res.redirect("/login");

  req.user = user;
  next();
}

async function checkAuth(req, res, next) {
  const userUid = req.cookies?.uid;

  const user = getUser(userUid);

  req.user = user;
  next();
}

module.exports = {
  restrictToLoggedinUserOnly,
  checkAuth,
};