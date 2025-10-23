import { Request, Response } from "express";
import { EventService } from "../services/event.service";
import { CreateEventDTO } from "../types/event.types";

export class EventController {
  private service: EventService;

  constructor() {
    this.service = new EventService();
  }

  createEvent = async (req: Request, res: Response): Promise<void> => {
    const { name, total_seats }: CreateEventDTO = req.body;
    const result = await this.service.createEvent({ name, total_seats });
    res.status(201).json(result);
  };

  getEventById = async (req: Request, res: Response): Promise<void> => {
    const id = parseInt(req.params.id);
    const result = await this.service.getEventById(id);
    res.status(200).json(result);
  };

  getAvailableSeats = async (req: Request, res: Response): Promise<void> => {
    const id = parseInt(req.params.id);
    const result = await this.service.getAvailableSeats(id);
    res.status(200).json(result);
  };

  getAllEvents = async (_req: Request, res: Response): Promise<void> => {
    const result = await this.service.getAllEvents();
    res.status(200).json(result);
  };
}
