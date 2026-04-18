const express = require('express');
const router = express.Router();

const { requireSignin, isAuth, isAdmin } = require('../controllers/auth');

const {
  users,
  userById,
  read,
  update,
  purchaseHistory,
  getCart,
  updateCart,
} = require('../controllers/user');

router.get('/secret/:userId', requireSignin, isAuth, isAdmin, (req, res) => {
  res.json({
    user: req.profile,
  });
});

router.get('/user/:userId', requireSignin, isAuth, read);
router.put('/user/:userId', requireSignin, isAuth, update);
router.get('/orders/by/user/:userId', requireSignin, isAuth, purchaseHistory);
router.get('/cart/user/:userId', requireSignin, isAuth, getCart);
router.put('/cart/user/:userId', requireSignin, isAuth, updateCart);
router.get('/users', users);

router.param('userId', userById);

module.exports = router;
