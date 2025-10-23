export interface CreateUserDTO {
  name: string;
  email: string;
}

export interface UserResponseDTO {
  id: number;
  user_id: string;
  name: string;
  email: string;
  created_at: Date;
  updated_at: Date;
}

export interface UserResponse {
  success: boolean;
  data: UserResponseDTO;
  message: string;
}