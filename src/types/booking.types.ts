export interface Booking {
  id: number;
  event_id: number;
  user_id: number;
  created_at: Date;
}

export interface CreateBookingDTO {
  event_id: number;
  user_id: string;
}

export interface BookingResponseDTO {
  id: number;
  event_id: number;
  user_id: string;
  created_at: Date;
  updated_at: Date;
  event?: Event;
}

export interface BookingResponse {
  success: boolean;
  data?: BookingResponseDTO;
  message?: string;
}