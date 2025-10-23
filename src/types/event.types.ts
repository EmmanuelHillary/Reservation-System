export interface Event {
  id: number;
  name: string;
  total_seats: number;
}

export interface CreateEventDTO {
  name: string;
  total_seats: number;
}

export interface EventResponseDTO {
  id: number;
  name: string;
  total_seats: number;
  created_at: Date;
  updated_at: Date;
}

export interface EventResponse {
  success: boolean;
  data: EventResponseDTO;
  message: string;
}

export interface EventListResponse {
  success: boolean;
  data: EventResponseDTO[];
  message: string;
}

export interface AvailableSeatsDTO {
  available_seats: number;
  event_id: number;
  total_seats: number;
}

export interface AvailableSeatsResponse {
  success: boolean;
  data: AvailableSeatsDTO;
  message: string;
}