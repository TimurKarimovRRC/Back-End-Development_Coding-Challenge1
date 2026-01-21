import express, { Request, Response } from "express";
import { get_all_players, find_player_by_id, get_player_rating_by_id } from "./services/playerService";



export const app = express();

app.get("/api/v1/health", (request: Request, response: Response) => {
  response.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    
  });
});

app.get("/api/v1/players", (request: Request, response: Response) => {
  const result = get_all_players();
  response.json(result);
});

app.get("/api/v1/players/:id", (request: Request, response: Response) => {
  const player_identifier = Number(request.params.id);

  if (Number.isNaN(player_identifier)) {
    response.status(400).json({ error: "Player id must be a number." });
    return;
  }

  const player = find_player_by_id(player_identifier);

  if (!player) {
    response.status(404).json({ error: "Player not found." });
    return;
  }

  response.json(player);
});

app.get("/api/v1/players/:id/rating", (request: Request, response: Response) => {
  const player_identifier = Number(request.params.id);

  if (Number.isNaN(player_identifier)) {
    response.status(400).json({ error: "Player id must be a number." });
    return;
  }

  const rating_response = get_player_rating_by_id(player_identifier);

  if (!rating_response) {
    response.status(404).json({ error: "Player not found." });
    return;
  }

  response.json(rating_response);
});