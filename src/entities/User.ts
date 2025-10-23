import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from "typeorm";
import { Booking } from "./Booking";

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", unique: true, name: "user_id" })
  user_id!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

  @CreateDateColumn({ name: "created_at" })
  created_at!: Date;

  @CreateDateColumn({ name: "updated_at" })
  updated_at!: Date;

  @OneToMany(() => Booking, (booking: Booking) => booking.user)
  bookings?: Booking[];
}
