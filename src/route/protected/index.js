import express from "express";

const ProtectedRoute = express.Router();

/**
 * this is user api protected route
 */

ProtectedRoute.post("/api/protected/user/create", (req, res) => {
  res.status(200).json({ message: "create user page is under construction" });
});
ProtectedRoute.get("/api/protected/user/", (req, res) => {
  res.status(200).json({ message: "get user page is under construction" });
});
ProtectedRoute.get("/api/protected/user/:id", (req, res) => {
  res
    .status(200)
    .json({ message: "get user by id page is under construction" });
});
ProtectedRoute.put("/api/protected/user/update/:id", (req, res) => {
  res
    .status(200)
    .json({ message: "update user by id page is under construction" });
});
ProtectedRoute.delete("/api/protected/user/delete/:id", (req, res) => {
  res
    .status(200)
    .json({ message: "delete user by id page is under construction" });
});
/**
 * end of user api protected route
 */
/**
 * PLAYER ROLE PROTECTED ROUTE
 */

ProtectedRoute.post("api/protected/player-role/create", (req, res) => {
  res.status(200).json({ message: "create player-role page is under construction" });
});
ProtectedRoute.get("/api/protected/player-role/profile", (req, res) => {
  res.status(200).json({ message: "get player-role page is under construction" });
});
ProtectedRoute.get("/api/protected/player-role/:id", (req, res) => {
  res
    .status(200)
    .json({ message: "get player-role by id page is under construction" });
});
ProtectedRoute.put("/api/protected/player-role/:id", (req, res) => {
  res
    .status(200)
    .json({ message: "update player-role by id page is under construction" });
});
ProtectedRoute.delete("/api/protected/player-role/:id", (req, res) => {
  res
    .status(200)
    .json({ message: "delete player-role by id page is under construction" });
});
/**
 * end of PLAYER ROLE PROTECTED ROUTE
 */

/**
 * TEAM ROLE PROTECTED ROUTE
 */

ProtectedRoute.post("api/protected/team-role/create", (req, res) => {
  res.status(200).json({ message: "create team-role page is under construction" });
});
ProtectedRoute.get("/api/protected/team-role/profile", (req, res) => {
  res.status(200).json({ message: "get team-role page is under construction" });
});
ProtectedRoute.get("/api/protected/team-role/:id", (req, res) => {
  res
    .status(200)
    .json({ message: "get team-role by id page is under construction" });
});
ProtectedRoute.put("/api/protected/team-role/:id", (req, res) => {
  res
    .status(200)
    .json({ message: "update team-role by id page is under construction" });
});
ProtectedRoute.delete("/api/protected/team-role/:id", (req, res) => {
  res
    .status(200)
    .json({ message: "delete team-role by id page is under construction" });
});
/**
 * end of TEAM ROLE PROTECTED ROUTE
 */

/**
 * AVAILABLE SYSTEM ROLE PROTECTED ROUTE
 */

ProtectedRoute.post("api/protected/available-system/create", (req, res) => {
    res.status(200).json({ message: "create available-system page is under construction" });
});
ProtectedRoute.get("/api/protected/available-system/profile", (req, res) => {
  res.status(200).json({ message: "get available-system page is under construction" });
});
ProtectedRoute.get("/api/protected/available-system/:id", (req, res) => {
    res.status(200).json({ message: "get available-system by id page is under construction" });
});
ProtectedRoute.put("/api/protected/available-system/:id", (req, res) => {
    res.status(200).json({ message: "update available-system by id page is under construction" });
});
ProtectedRoute.delete("/api/protected/available-system/:id", (req, res) => {
    res.status(200).json({ message: "delete available-system by id page is under construction" });
});
/**
 * end of AVAILABLE SYSTEM ROLE PROTECTED ROUTE
 */

/**
 * BOOKING SYSTEM ROLE PROTECTED ROUTE
 */
ProtectedRoute.post("api/protected/booking-system/create", (req, res) => {
    res.status(200).json({ message: "create booking-system page is under construction" });
});
ProtectedRoute.get("/api/protected/booking-system/profile", (req, res) => {
  res.status(200).json({ message: "get booking-system page is under construction" });
});
ProtectedRoute.get("/api/protected/booking-system/:id", (req, res) => {
    res.status(200).json({ message: "get booking-system by id page is under construction" });
});
ProtectedRoute.put("/api/protected/booking-system/:id", (req, res) => {
    res.status(200).json({ message: "update booking-system by id page is under construction" });
});
ProtectedRoute.delete("/api/protected/booking-system/:id", (req, res) => {
    res.status(200).json({ message: "delete booking-system by id page is under construction" });
});
/**
 * end of BOOKING SYSTEM ROLE PROTECTED ROUTE
 */

/**
 * BOOKING PLAYERS ROLE PROTECTED ROUTE
 */

ProtectedRoute.post("api/protected/booking-players/create", (req, res) => {
    res.status(200).json({ message: "create booking-players page is under construction" });
});
ProtectedRoute.get("/api/protected/booking-players/profile", (req, res) => {
  res.status(200).json({ message: "get booking-players page is under construction" });
});
ProtectedRoute.get("/api/protected/booking-players/:id", (req, res) => {
    res.status(200).json({ message: "get booking-players by id page is under construction" });
});
ProtectedRoute.put("/api/protected/booking-players/:id", (req, res) => {
    res.status(200).json({ message: "update booking-players by id page is under construction" });
});
ProtectedRoute.delete("/api/protected/booking-players/:id", (req, res) => {
    res.status(200).json({ message: "delete booking-players by id page is under construction" });
});
/**
 * end of BOOKING PLAYERS ROLE PROTECTED ROUTE
 */

/**
 * BOOKING TEAMS ROLE PROTECTED ROUTE
 */
ProtectedRoute.post("api/protected/booking-teams/create", (req, res) => {
    res.status(200).json({ message: "create booking-teams page is under construction" });
});
ProtectedRoute.get("/api/protected/booking-teams/profile", (req, res) => {
  res.status(200).json({ message: "get booking-teams page is under construction" });
});
ProtectedRoute.get("/api/protected/booking-teams/:id", (req, res) => {
    res.status(200).json({ message: "get booking-teams by id page is under construction" });
});
ProtectedRoute.put("/api/protected/booking-teams/:id", (req, res) => {
    res.status(200).json({ message: "update booking-teams by id page is under construction" });
});
ProtectedRoute.delete("/api/protected/booking-teams/:id", (req, res) => {
    res.status(200).json({ message: "delete booking-teams by id page is under construction" });
});
/**
 * end of BOOKING TEAMS ROLE PROTECTED ROUTE
 */

/**
 * PAYMENT ROLE PROTECTED ROUTE
 */

ProtectedRoute.post("api/protected/payment/create", (req, res) => {
    res.status(200).json({ message: "create payment page is under construction" });
});
ProtectedRoute.get("/api/protected/payment/profile", (req, res) => {
  res.status(200).json({ message: "get payment page is under construction" });
});
ProtectedRoute.get("/api/protected/payment/:id", (req, res) => {
    res.status(200).json({ message: "get payment by id page is under construction" });
});
ProtectedRoute.put("/api/protected/payment/:id", (req, res) => {
    res.status(200).json({ message: "update payment by id page is under construction" });
});
ProtectedRoute.delete("/api/protected/payment/:id", (req, res) => {
    res.status(200).json({ message: "delete payment by id page is under construction" });
});
/**
 * end of PAYMENT ROLE PROTECTED ROUTE
 */

/**
 * PAYMENT CONFIRMATION ROLE PROTECTED ROUTE
 */

ProtectedRoute.post("api/protected/payment-confirmation/create", (req, res) => {
    res.status(200).json({ message: "create payment-confirmation page is under construction" });
});
ProtectedRoute.get("/api/protected/payment-confirmation/profile", (req, res) => {
  res.status(200).json({ message: "get payment-confirmation page is under construction" });
});
ProtectedRoute.get("/api/protected/payment-confirmation/:id", (req, res) => {
    res.status(200).json({ message: "get payment-confirmation by id page is under construction" });
});
ProtectedRoute.put("/api/protected/payment-confirmation/:id", (req, res) => {
    res.status(200).json({ message: "update payment-confirmation by id page is under construction" });
});
ProtectedRoute.delete("/api/protected/payment-confirmation/:id", (req, res) => {
    res.status(200).json({ message: "delete payment-confirmation by id page is under construction" });
});
/**
 * end of PAYMENT CONFIRMATION ROLE PROTECTED ROUTE
 */

export { ProtectedRoute };
