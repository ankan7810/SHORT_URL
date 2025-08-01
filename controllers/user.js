const { v4: uuidv4 } = require("uuid");
const User = require("../models/user");
const { setUser } = require("../service/auth");

async function handleUserSignup(req, res) {
  const { name, email, password } = req.body;
  await User.create({
    name,
    email,
    password,
  });
  return res.redirect("/");
}

async function handleUserLogin(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });

  if (!user)
    return res.render("login", {
      error: "Invalid Username or Password",
    });

  const sessionId = uuidv4();
  /* we set our cokkie for particular web:
    const token=setUser(user)
    res.cookie("uid",token,{
      //////avalible for ".piyashgarg.dev" means any web site including piyashgarg.dev.but if we not put . then it's only avalible
      ////// for this particular website.
      domain:'.piyashgarg.dev'
    })
  */
  setUser(sessionId, user);
  res.cookie("uid", sessionId);
  return res.redirect("/");
  /*jokhon user login korta jai tokhon check kora hoccha user authorised acha kina.
  const token =setUser(token)
  return res.json(token)
  */
}

module.exports = {
  handleUserSignup,
  handleUserLogin,
};