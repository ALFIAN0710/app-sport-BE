import express from "express";

const PublicRoute = express.Router();

/**
 * THIS IS PUBLIC ROUTE
 */

/** LANDING PAGE HOME PUBLIC  */

PublicRoute.get("/api/public/landing-page/home", (req, res) => {
  res.status(200).json({ message: "This is landing page home public route" });
});
PublicRoute.get("/api/public/landing-page/about", (req, res) => {
  res.status(200).json({ message: "This is landing page about public route" });
});
PublicRoute.get("/api/public/landing-page/feature", (req, res) => {
  res.status(200).json({ message: "This is landing page feature public route" });
});
PublicRoute.get("/api/public/landing-page/contact", (req, res) => {
  res.status(200).json({ message: "This is landing page contact public route" });
});
PublicRoute.get("/api/public/landing-page/service", (req, res) => {
  res.status(200).json({ message: "This is landing page service public route" });
});

export { PublicRoute };