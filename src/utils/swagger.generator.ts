import j2s from "joi-to-swagger";
import { createBookingSchema } from "../validators/booking.validator";
import { createEventSchema } from "../validators/event.validator";
import { createUserSchema } from "../validators/user.validator";

export function generateOpenAPISpec() {
  const { swagger: bookingSwagger } = j2s(createBookingSchema);
  const { swagger: createEventSwagger } = j2s(createEventSchema);
  const { swagger: createUserSwagger } = j2s(createUserSchema);

  return {
    openapi: "3.0.0",
    info: {
      title: "Reservation System API",
      version: "1.0.0",
      description: "API for reserving bookings for events",
    },
    servers: [{ url: process.env.API_PREFIX || "/api" }],
    paths: {
      "/bookings/reserve": {
        post: {
          summary: "Reserve a booking for an event",
          tags: ["Bookings"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/CreateBookingDTO" },
              },
            },
          },
          responses: {
            "201": {
              description: "Booking created",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/BookingResponse" },
                },
              },
            },
            "400": {
              description: "Validation error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ValidationErrorResponse" },
                },
              },
            },
            "404": {
              description: "Event not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/NotFoundErrorResponse" },
                },
              },
            },
            "409": {
              description: "Conflict (duplicate booking or no seats available)",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ConflictErrorResponse" },
                },
              },
            },
            "500": {
              description: "Internal server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/InternalServerErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/events": {
        post: {
          summary: "Create a new event",
          tags: ["Events"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/CreateEventDTO" },
              },
            },
          },
          responses: {
            "201": {
              description: "Event created successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/EventResponse" },
                },
              },
            },
            "400": {
              description: "Validation error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ValidationErrorResponse" },
                },
              },
            },
            "409": {
              description: "Conflict (event with this name already exists)",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ConflictErrorResponse" },
                },
              },
            },
            "500": {
              description: "Internal server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/InternalServerErrorResponse" },
                },
              },
            },
          },
        },
        get: {
          summary: "Get all events",
          tags: ["Events"],
          responses: {
            "200": {
              description: "List of events retrieved successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/EventListResponse" },
                },
              },
            },
            "500": {
              description: "Internal server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/InternalServerErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/events/{id}": {
        get: {
          summary: "Get event by ID",
          tags: ["Events"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "integer" },
              description: "ID of the event to retrieve",
            },
          ],
          responses: {
            "200": {
              description: "Event retrieved successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/EventResponse" },
                },
              },
            },
            "404": {
              description: "Event not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/NotFoundErrorResponse" },
                },
              },
            },
            "500": {
              description: "Internal server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/InternalServerErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/events/{id}/seats": {
        get: {
          summary: "Get available seats for an event",
          tags: ["Events"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "integer" },
              description: "ID of the event to check available seats for",
            },
          ],
          responses: {
            "200": {
              description: "Available seats retrieved successfully",
              content: {
                "application/json": {
                  schema: {
                    $ref: "#/components/schemas/AvailableSeatsResponse",
                  },
                },
              },
            },
            "404": {
              description: "Event not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/NotFoundErrorResponse" },
                },
              },
            },
            "500": {
              description: "Internal server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/InternalServerErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/users": {
        post: {
          summary: "Create a new user",
          tags: ["Users"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/CreateUserDTO" },
              },
            },
          },
          responses: {
            "201": {
              description: "User created successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/UserResponse" },
                },
              },
            },
            "400": {
              description: "Validation error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ValidationErrorResponse" },
                },
              },
            },
            "409": {
              description: "Conflict (user with this email already exists)",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ConflictErrorResponse" },
                },
              },
            },
            "500": {
              description: "Internal server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/InternalServerErrorResponse" },
                },
              },
            },
          },
        },
      },
      "/users/{id}": {
        get: {
          summary: "Get user by ID",
          tags: ["Users"],
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "integer" },
              description: "ID of the user to retrieve",
            },
          ],
          responses: {
            "200": {
              description: "User retrieved successfully",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/UserResponse" },
                },
              },
            },
            "404": {
              description: "User not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/NotFoundErrorResponse" },
                },
              },
            },
            "500": {
              description: "Internal server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/InternalServerErrorResponse" },
                },
              },
            },
          },
        },
      },
    },
    components: {
      schemas: {
        CreateEventDTO: createEventSwagger,
        CreateUserDTO: createUserSwagger,
        CreateBookingDTO: bookingSwagger,

        EventResponseDTO: {
          type: "object",
          properties: {
            id: { type: "integer" },
            name: { type: "string" },
            total_seats: { type: "integer" },
            created_at: { type: "string", format: "date-time" },
            updated_at: { type: "string", format: "date-time" },
          },
          required: ["id", "name", "total_seats", "created_at", "updated_at"],
        },
        AvailableSeatsDTO: {
          type: "object",
          properties: {
            available_seats: { type: "integer" },
            event_id: { type: "integer" },
            total_seats: { type: "integer" },
          },
          required: ["available_seats", "event_id", "total_seats"],
        },
        UserResponseDTO: {
          type: "object",
          properties: {
            id: { type: "integer" },
            user_id: { type: "string" },
            name: { type: "string" },
            email: { type: "string", format: "email" },
            created_at: { type: "string", format: "date-time" },
            updated_at: { type: "string", format: "date-time" },
          },
          required: ["id", "user_id", "name", "email", "created_at", "updated_at"],
        },
        BookingResponseDTO: {
          type: "object",
          properties: {
            id: { type: "integer" },
            user_id: { type: "integer" },
            event_id: { type: "integer" },
            created_at: { type: "string", format: "date-time" },
            updated_at: { type: "string", format: "date-time" },
          },
          required: [
            "id",
            "user_id",
            "event_id",
            "status",
            "created_at",
            "updated_at",
          ],
        },

        EventResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", enum: [true] },
            data: { $ref: "#/components/schemas/EventResponseDTO" },
            message: { type: "string" },
          },
          required: ["success", "data", "message"],
        },
        EventListResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", enum: [true] },
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/EventResponseDTO" },
            },
            message: { type: "string" },
          },
          required: ["success", "data", "message"],
        },
        AvailableSeatsResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", enum: [true] },
            data: { $ref: "#/components/schemas/AvailableSeatsDTO" },
            message: { type: "string" },
          },
          required: ["success", "data", "message"],
        },
        UserResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", enum: [true] },
            data: { $ref: "#/components/schemas/UserResponseDTO" },
            message: { type: "string" },
          },
          required: ["success", "data", "message"],
        },
        BookingResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", enum: [true] },
            data: { $ref: "#/components/schemas/BookingResponseDTO" },
            message: { type: "string" },
          },
          required: ["success", "data", "message"],
        },

        ValidationErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", enum: [false] },
            error: {
              type: "object",
              properties: {
                code: { type: "string" },
                message: { type: "string" },
                details: { type: "object" },
              },
              required: ["code", "message"],
            },
          },
          required: ["success", "error"],
          example: {
            success: false,
            error: { code: "VALIDATION_ERROR", message: "Validation failed" },
          },
        },
        NotFoundErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", enum: [false] },
            error: {
              type: "object",
              properties: {
                code: {
                  type: "string",
                  enum: ["NOT_FOUND"],
                },
                message: { type: "string" },
              },
              required: ["code", "message"],
            },
          },
          required: ["success", "error"],
          example: {
            success: false,
            error: {
              code: "NOT_FOUND",
              message: "Resource not found",
            },
          },
        },
        ConflictErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", enum: [false] },
            error: {
              type: "object",
              properties: {
                code: { type: "string", enum: ["CONFLICT_ERROR"] },
                message: { type: "string" },
              },
              required: ["code", "message"],
            },
          },
          required: ["success", "error"],
          example: {
            success: false,
            error: {
              code: "CONFLICT_ERROR",
              message: "Resource already exists",
            },
          },
        },
        InternalServerErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", enum: [false] },
            error: {
              type: "object",
              properties: {
                code: {
                  type: "string",
                  enum: ["INTERNAL_SERVER_ERROR"],
                },
                message: { type: "string" },
              },
              required: ["code", "message"],
            },
          },
          required: ["success", "error"],
          example: {
            success: false,
            error: {
              code: "INTERNAL_SERVER_ERROR",
              message: "An internal server error occurred",
            },
          },
        },
      },
    },
  };
}
