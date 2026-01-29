import express from "express";
import { PublicRoute } from "../route/public/index.js";
import { ProtectedRoute } from "../route/protected/index.js";
export const App = express();
import { ErrorMiddleware } from "../midleware/Error-Middleware.js";
App.use(express.json());
App.use(express.urlencoded({ extended: true }));

App.use(PublicRoute);
App.use(ProtectedRoute);

App.use(ErrorMiddleware);
